"""Public domain under CC0 1.0 https://creativecommons.org/publicdomain/zero/1.0/
Standalone synthetic reconciliation exercise. No Rift dependencies.
Run python3 check.py for the benchmark or pass two CSV paths to compare.
"""
import csv
import sys
from pathlib import Path

def read(path):
    with open(path, newline="", encoding="utf-8-sig") as f:
        rows = csv.reader(f)
        if next(rows, None) != ["id", "cents"]:
            raise ValueError("Expected id,cents")
        result = {}
        for key, amount in rows:
            if not key.strip() or key in result:
                raise ValueError("Missing or duplicate ID")
            result[key] = int(amount)
        if not result:
            raise ValueError("No data")
        return result

def compare(a, b):
    return sorted(k for k in a.keys() | b.keys() if a.get(k) != b.get(k))

def benchmark():
    ref = {str(i): 10000+i for i in range(100)}
    totals = records = 0
    for i in range(100):
        test = ref.copy()
        test[str(i)] += 400
        if i % 2 == 0:
            test[str(i+1)] -= 400
        totals += sum(ref.values()) != sum(test.values())
        records += bool(compare(ref, test))
    print("Defects detected out of 100", totals, "by total,", records, "by ID")
    assert (totals, records) == (50, 100)
    assert not compare(ref, ref)
    assert compare({"a": 1}, {"b": 1}) == ["a", "b"]

if __name__ == "__main__":
    if len(sys.argv) == 1:
        benchmark()
    elif len(sys.argv) == 3:
        left, right = map(read, sys.argv[1:])
        changes = compare(left, right)
        for key in changes:
            print(repr(key), left.get(key), right.get(key))
        sys.exit(int(bool(changes)))
    else:
        sys.exit("Usage: python3 check.py [before.csv after.csv]")
