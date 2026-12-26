---
title: Read numbers and flags from CSV
topic_id: addon.kubejs-csv.kubejs-csv-values
kind: guide
addon_id: kubejs-csv
folders:
  - server_scripts
examples:
  - addon.kubejs-csv.kubejs-csv-values.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Convert a value before doing arithmetic or comparing it to a boolean.

## Syntax

`CsvIO.parse(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'flag,count\nFALSE,007\n'` | Input string to parse. |

`CsvIO.parse(text)` reads one row with a flag and a count. The example checks the flag as text and converts the count with `Number`.

## Example

```javascript
// Use two columns and one data row
const rows = CsvIO.parse('flag,count\nFALSE,007\n')
// Read the first data row
const row = rows.get(0)
// Compare the text explicitly
const enabled = String(row.get('flag')) === 'true'
// Convert the count before adding one
const count = Number(row.get('count'))
console.info(enabled)
console.info(count + 1)
```

## What it does

The script prints `false` and `8`. Leading zeroes disappear during parsing. Keep each header unique because a later column with the same name overwrites the earlier one.
