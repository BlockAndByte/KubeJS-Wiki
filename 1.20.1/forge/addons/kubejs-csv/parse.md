---
title: "Read CSV rows"
topic_id: addon.kubejs-csv.parse
kind: guide
addon_id: kubejs-csv
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-csv.parse.example1
---

Requires [KubeJS CSV 1.0.0](https://www.curseforge.com/minecraft/mc-mods/kubejs-csv/files/6985835).

`kubejs/server_scripts/kubejs-csv_parse.js`

## Syntax

`CsvIO.parse(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'item,count,enabled\napple,3,true\npear,2,false'` | Input string to parse. |

`CsvIO.parse(text)` uses the first line for the field names. `rows[0]` reads the first data row and `rows[1]` reads the second.

## Example

```javascript
// Read item names, counts and availability when the server starts.
ServerEvents.loaded(event => {
	// Use the first line for column names.
	const rows = CsvIO.parse('item,count,enabled\napple,3,true\npear,2,false')
	console.info(rows[0].item + '/' + (rows[0].count + 1) + '/' + typeof rows[0].enabled + '/' + rows[1].enabled)
})
```

## What it does

The log prints `apple/4/object/false`. Adding one to the count gives four. On this build Rhino reports the enabled field as an object. Compare `String(rows[0].enabled)` with `'true'` to check its value. A short row had no value for the missing column.
