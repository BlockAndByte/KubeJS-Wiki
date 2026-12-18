---
title: KubeJS CSV
topic_id: addon.kubejs-csv.overview
kind: addon
addon_id: kubejs-csv
folders:
  - server_scripts
examples:
  - addon.kubejs-csv.overview.example
section: Addons
---

Installed version `26.1.2-1.0.0` on Minecraft 26.1.2 NeoForge.

The CsvIO binding is available to server scripts.

Folder `kubejs/server_scripts/`

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the parse result in rows.
	const rows = CsvIO.parse('item,count\nminecraft:torch,4\n')
	console.info(rows.get(0).get('item'))
	console.info(CsvIO.toString([{ item: 'minecraft:torch', count: 4 }]))
})
```

## What it does

Parses a header and one item row, then serializes a row containing the same values.

## Write and read a CSV file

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

This uses an example file that is rewritten on each server start. `CsvIO.delete(path)` deletes the specified CSV file. The headless test verifies that the test-created file is gone after deletion.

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

[Source repository](https://github.com/ChloePrime/KubeJS-CSV) · [All addons](index.md)
