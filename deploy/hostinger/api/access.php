<?php
// Forward only the form fields to Rift's Worker. The Worker validates before saving to KV.
header('Content-Type: application/json');
header('Cache-Control: no-store');
function reject_request(int $status, string $message): void {
    http_response_code($status);
    echo json_encode(['ok' => false, 'error' => $message]);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    reject_request(405, 'Only POST requests are accepted.');
}
if (isset($_SERVER['HTTP_ORIGIN']) && !in_array($_SERVER['HTTP_ORIGIN'], ['https://rift.lt', 'https://www.rift.lt'], true)) {
    reject_request(403, 'Use the form on this site.');
}
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
    reject_request(415, 'Please send the request as JSON.');
}
$body = file_get_contents('php://input', false, null, 0, 16385);
if ($body === false || strlen($body) > 16384) {
    reject_request(413, 'Please shorten your request.');
}
$worker = curl_init('https://rift.swir-victoryweb.workers.dev/api/access');
curl_setopt_array($worker, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => $body,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 4,
    CURLOPT_TIMEOUT => 12,
]);
$response = curl_exec($worker);
$status = curl_getinfo($worker, CURLINFO_RESPONSE_CODE);
if (!$response || !isset(json_decode($response, true)['ok'])) {
    reject_request(503, 'Unable to contact Rift. Please try again or email the team.');
}
http_response_code($status);
echo $response;
