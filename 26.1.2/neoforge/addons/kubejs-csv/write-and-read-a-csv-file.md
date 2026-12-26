---
title: Write and read a CSV file
topic_id: addon.kubejs-csv.write-and-read-a-csv-file
kind: guide
addon_id: kubejs-csv
folders:
  - server_scripts
examples:
  - addon.kubejs-csv.write-and-read-a-csv-file.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`CsvIO.write(path, rows)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `path` | Location of the resource or file. |
| `rows` | `[{ item: 'minecraft:torch', count: 4 }]` | Records to write as CSV rows. |

`CsvIO.read(path).get(key).get(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `path` | Location of the resource or file. |
| `get.key` | `0` | Selects the entry to read. |
| `get.key (2)` | `'item'` | Selects the entry to read. |

`CsvIO.write(path, rows)` stores an array of rows in a CSV file. Pass the same path to `CsvIO.read(path)` and use `.get(0)` to access the first row.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the path text for use below.
	const path = 'kubejs/addon-example.csv'
	// Path, data.
	CsvIO.write(path, [{ item: 'minecraft:torch', count: 4 }])
	console.info(CsvIO.read(path).get(0).get('item'))
})
```

## What it does

The example overwrites `kubejs/addon-example.csv` on each server start and logs `minecraft:torch`. It leaves the file in place.

In a separate check, `CsvIO.delete(path)` removed the file.

Reading a missing file returned `null`. For repeated headers, see [Read duplicate CSV column names](kubejs-csv-duplicate.md).

## Issues

> In version 26.1.2-1.0.0, the parser splits quoted commas and turns an embedded newline into a second row. The write-to-string and parse round trip also split an item name containing a comma. Short rows omit trailing empty fields, and extra fields beyond the header are ignored. The quoted-comma loss also occurs after writing a file with `CsvIO.write()` and reading it back with `CsvIO.read()`.
>
> ```javascript
> // Store the raw text for use below.
> const raw = 'label,note\n"coal, charcoal","line one\nline two"\n'
> // Store the parse result in rows.
> const rows = CsvIO.parse(raw)
> console.info(rows.size())
> ```
