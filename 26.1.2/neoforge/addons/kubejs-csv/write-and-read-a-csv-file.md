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

This uses an example file that is rewritten on each server start. `CsvIO.delete(path)` deletes the specified CSV file. On the headless server, the file was gone after deletion.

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
