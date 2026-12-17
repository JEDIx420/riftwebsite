-- Rebuild the synthetic example with DuckDB in the folder containing lines.json.
COPY (
  SELECT line_id, approved AS tenant_id, bill_cents
  FROM read_json_auto('lines.json')
  ORDER BY line_id ASC
) TO 'approved.parquet' (FORMAT PARQUET);

-- Deliberately change the row order as well as two customer IDs.
COPY (
  SELECT line_id, staged AS tenant_id, bill_cents
  FROM read_json_auto('lines.json')
  ORDER BY line_id DESC
) TO 'staged.parquet' (FORMAT PARQUET);
