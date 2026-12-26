---
title: Write CSV rows with different columns
topic_id: addon.kubejs-csv.kubejs-csv-columns
kind: guide
addon_id: kubejs-csv
folders:
  - server_scripts
examples:
  - addon.kubejs-csv.kubejs-csv-columns.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use KubeJS CSV to combine the fields from two records.

## Syntax

`CsvIO.toString(rows)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `rows` | `[ { item: 'minecraft:stick', count: 2 }, { item: 'minecraft:coal', enabled: true } ]` | Records to serialize as CSV text. |

`CsvIO.toString(rows)` builds a header from the keys across both objects. A missing key leaves an empty cell.

## Example

```javascript
// Build a CSV string from rows with different fields
const text = CsvIO.toString([
	{ item: 'minecraft:stick', count: 2 },
	{ item: 'minecraft:coal', enabled: true }
])
console.info(text)
```

## What it does

The header is `item,count,enabled`. The writer leaves missing cells blank. Parsing the output keeps an empty middle field but omits an empty final field.
