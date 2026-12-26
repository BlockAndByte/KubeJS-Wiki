---
title: Read empty CSV cells
topic_id: addon.kubejs-csv.kubejs-csv-cells
kind: guide
addon_id: kubejs-csv
folders:
  - server_scripts
examples:
  - addon.kubejs-csv.kubejs-csv-cells.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

KubeJS CSV treats empty cells differently depending on their position.

## Syntax

`CsvIO.parse(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'a,b,c\n1,,'` | Input string to parse. |

`CsvIO.parse(text)` uses the first line as headers. Compare the number of keys in the first data row when empty cells are at the end or in the middle.

## Example

```javascript
// Read one row with two trailing empty cells.
const trailing = CsvIO.parse('a,b,c\n1,,')[0]
// Read one row with an empty middle cell.
const middle = CsvIO.parse('a,b,c\n1,,3')[0]
console.info(trailing.size())
console.info(middle.size())
console.info(String(middle.b) === '')
```

## What it does

The first parse returns a row with one key. The second returns a row with three keys, and its middle value is an empty string. A duplicate column name keeps the last value. If a script depends on a column, check that the key exists before reading it.
