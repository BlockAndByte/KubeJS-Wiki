---
title: Parse and serialize CSV rows
topic_id: addon.kubejs-csv.parse-and-serialize-csv-rows
kind: guide
addon_id: kubejs-csv
folders:
  - server_scripts
examples:
  - addon.kubejs-csv.overview.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`CsvIO.parse(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'item,count\nminecraft:torch,4\n'` | Input string to parse. |

`CsvIO.toString(rows)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `rows` | `[{ item: 'minecraft:torch', count: 4 }]` | Records to serialize as CSV text. |

`CsvIO.parse(text)` turns the header and data into rows. `CsvIO.toString(rows)` converts an array of row objects back to CSV text.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Read the item and count columns from the CSV string.
	const rows = CsvIO.parse('item,count\nminecraft:torch,4\n')
	console.info(rows.get(0).get('item'))
	console.info(CsvIO.toString([{ item: 'minecraft:torch', count: 4 }]))
})
```

## What it does

Parses a header and one item row, then serializes a row containing the same values.

See [limitations for commas and line breaks](write-and-read-a-csv-file.md#issues).
