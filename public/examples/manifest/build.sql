-- Optional. Run with DuckDB in an empty folder to regenerate the five sample files.
CREATE TEMP TABLE charges (line_id BIGINT, amount_cents BIGINT);
INSERT INTO charges VALUES
  (101, 12000), (102, 8000), (103, 5000),
  (201, 6900), (202, 4900), (203, 3300);

-- Two independent key ranges. Rearrange the rows to demonstrate matching by ID.
COPY (SELECT * FROM charges WHERE line_id < 200 ORDER BY line_id)
  TO 'source-a.parquet' (FORMAT PARQUET);
COPY (SELECT * FROM charges WHERE line_id >= 200 ORDER BY line_id)
  TO 'source-b.parquet' (FORMAT PARQUET);
COPY (SELECT * FROM charges WHERE line_id < 200 ORDER BY line_id DESC)
  TO 'target-a.parquet' (FORMAT PARQUET);
COPY (SELECT * FROM charges WHERE line_id >= 200 ORDER BY line_id DESC)
  TO 'target-b.parquet' (FORMAT PARQUET);

-- One price in the second range changes from $49.00 to $490.00.
UPDATE charges SET amount_cents = 49000 WHERE line_id = 202;
COPY (SELECT * FROM charges WHERE line_id >= 200 ORDER BY line_id DESC)
  TO 'updated-b.parquet' (FORMAT PARQUET);
