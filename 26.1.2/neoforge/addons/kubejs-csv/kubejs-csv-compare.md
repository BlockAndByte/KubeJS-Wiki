---
title: Compare CSV numbers
topic_id: addon.kubejs-csv.kubejs-csv-compare
kind: guide
addon_id: kubejs-csv
folders:
  - server_scripts
examples:
  - addon.kubejs-csv.kubejs-csv-compare.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Compare the same numeric cell using two access styles.

## Syntax

`CsvIO.parse(text).get(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'quantity\n34'` | Input string to parse. |
| `key` | `0` | Selects the entry to read. |

`row.get(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'quantity'` | Selects the entry to read. |

`row.quantity` reads the numeric property. Use `Number(row.get('quantity'))` to convert the map value before strict comparison.

## Example

```javascript
// Run once on the first player tick after the script loads.
let compareChecked = false

// Compare the same numeric cell using two access styles.
PlayerEvents.tick(event => {
	if (compareChecked) return
	compareChecked = true
	// Read the first row after the header.
	const row = CsvIO.parse('quantity\n34').get(0)
	// Convert the value returned by the Java map.
	const quantity = Number(row.get('quantity'))
	console.info('Quantity matches ' + (quantity === 34 && row.quantity === 34))
})
```

## What it does

The property supplies a JavaScript number. Convert the map result with Number() before comparing it with a numeric literal.
