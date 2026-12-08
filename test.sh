#!/bin/sh
# Test the GPS one-liner entry.
# 1. Run main.ts into a scratch directory.
# 2. Check the output is one line, 1-200 characters, and byte-identical
#    to entry.txt.
set -eu
cd "$(dirname "$0")"

rm -rf out
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts

test -f out/entry.txt
if ! cmp -s out/entry.txt entry.txt; then
  echo "FAIL: out/entry.txt differs from entry.txt"
  diff out/entry.txt entry.txt || true
  exit 1
fi

chars=$(wc -m < out/entry.txt)
lines=$(wc -l < out/entry.txt)
echo "characters: $chars"
echo "newline count: $lines"
if [ "$chars" -lt 1 ] || [ "$chars" -gt 200 ]; then
  echo "FAIL: entry must be 1-200 characters, got $chars"
  exit 1
fi
if [ "$lines" -ne 0 ]; then
  echo "FAIL: entry must be a single line with no trailing newline"
  exit 1
fi

echo "PASS: entry is $chars characters, one line, matches entry.txt"
