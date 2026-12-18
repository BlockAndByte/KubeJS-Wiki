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

The first row has one key. The second has three keys, and its middle value is an empty string. A duplicate column name keeps the last value. If a script depends on a column, check that the key exists before reading it.
