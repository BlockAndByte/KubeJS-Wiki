---
title: Check the CSV separator
topic_id: addon.kubejs-csv.kubejs-csv-separator
kind: guide
addon_id: kubejs-csv
folders:
  - server_scripts
examples:
  - addon.kubejs-csv.kubejs-csv-separator.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Read a line containing semicolons.

## Syntax

`CsvIO.parse(text).get(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'item;count\nminecraft:stick;4'` | Input string to parse. |
| `key` | `0` | Selects the entry to read. |

`CsvIO.parse(text)` treats the semicolon in `item;count` as part of a single header. Use that entire string as the key.

## Example

```javascript
// Run once on the first player tick after the script loads.
let separatorChecked = false

// Read a line containing semicolons.
PlayerEvents.tick(event => {
	if (separatorChecked) return
	separatorChecked = true
	// Read a semicolon as part of the field.
	const row = CsvIO.parse('item;count\nminecraft:stick;4').get(0)
	console.info('One column ' + row.get('item;count'))
})
```

## What it does

The parser uses commas. Both the header and the data remain single fields here.
