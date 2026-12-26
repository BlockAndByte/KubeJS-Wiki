---
title: Read CSV numbers in scientific notation
topic_id: addon.kubejs-csv.kubejs-csv-notation
kind: guide
addon_id: kubejs-csv
folders:
  - server_scripts
examples:
  - addon.kubejs-csv.kubejs-csv-notation.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Read a decimal fraction and an exponent.

## Syntax

`CsvIO.parse(text).get(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'fraction,scale\n.25,2E-3'` | Input string to parse. |
| `key` | `0` | Selects the entry to read. |

`CsvIO.parse(text).get(0)` reads the first data row. Compare the decimal `.25` with the scientific notation `2E-3`.

## Example

```javascript
// Run once on the first player tick after the script loads.
let notationChecked = false

// Read a decimal fraction and an exponent.
PlayerEvents.tick(event => {
	if (notationChecked) return
	notationChecked = true
	// Read both values as properties.
	const row = CsvIO.parse('fraction,scale\n.25,2E-3').get(0)
	console.info('Decimal values ' + row.fraction + '/' + row.scale)
})
```

## What it does

The first cell becomes 0.25 and the second becomes 0.002.
