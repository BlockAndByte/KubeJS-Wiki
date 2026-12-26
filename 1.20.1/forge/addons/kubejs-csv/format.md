---
title: "Format rows as CSV text"
topic_id: addon.kubejs-csv.format
kind: guide
addon_id: kubejs-csv
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-csv.format.example1
---

Requires [KubeJS CSV 1.0.0](https://www.curseforge.com/minecraft/mc-mods/kubejs-csv/files/6985835).

`kubejs/server_scripts/kubejs-csv_format.js`

## Syntax

`CsvIO.toString(rows)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `rows` | `[{ item: 'apple' }, { item: 'pear' }]` | Records to serialize as CSV text. |

`CsvIO.toString(rows)` turns an array of records into CSV text. Here both records have just one field, `item`.

## Example

```javascript
// Print CSV text when the server loads.
ServerEvents.loaded(event => {
	// Format two rows under the same column heading.
	const text = CsvIO.toString([{ item: 'apple' }, { item: 'pear' }])
	console.info(text.trim().split('\n').join('/'))
})
```

## What it does

The first line is the column name. The two values follow on separate lines. The example replaces line breaks with slashes for the log, which prints `item/apple/pear`.
