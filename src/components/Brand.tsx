import Link from "next/link";

export function Mark() {
  return (
    <svg width="42" height="38" viewBox="0 0 44 40" fill="none" aria-hidden="true">
      <path fill="#1553dc" d="M0 35 18.7 3H29L10.3 35Z" />
      <path fill="#3176fe" d="M15 35 30.7 8l5.1 9L25.4 35Z" />
      <path fill="#1746ae" d="m30 35 8.1-13.9L44 35Z" />
    </svg>
  );
}

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Rift home">
      <Mark />
      Rift
    </Link>
  );
}
