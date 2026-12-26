---
title: Write only object rows
topic_id: addon.kubejs-csv.kubejs-csv-skip
kind: guide
addon_id: kubejs-csv
folders:
  - server_scripts
examples:
  - addon.kubejs-csv.kubejs-csv-skip.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Check which entries become CSV rows.

## Syntax

`CsvIO.toString(rows)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `rows` | `[3, { item: 'minecraft:stick' }, true]` | Records to serialize as CSV text. |

`CsvIO.toString(rows)` receives an array containing a number, an object and a Boolean. Check which entries appear in the output.

## Example

```javascript
// Run once on the first player tick after the script loads.
let skipChecked = false

// Check which entries become CSV rows.
PlayerEvents.tick(event => {
	if (skipChecked) return
	skipChecked = true
	// Include a number and a boolean alongside a record.
	const text = String(CsvIO.toString([3, { item: 'minecraft:stick' }, true]))
	console.info('Object rows ' + text.trim().split('\n').join('/'))
})
```

## What it does

The writer uses the object to build one header and one data row. It skips the standalone number and boolean.
