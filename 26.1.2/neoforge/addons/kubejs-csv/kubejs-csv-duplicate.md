---
title: Read duplicate CSV column names
topic_id: addon.kubejs-csv.kubejs-csv-duplicate
kind: guide
addon_id: kubejs-csv
folders:
  - server_scripts
examples:
  - addon.kubejs-csv.kubejs-csv-duplicate.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Check which value survives when two columns share a name.

## Syntax

`CsvIO.parse(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'material,material\noak,spruce'` | Input string to parse. |

`CsvIO.parse(text)` produces a row with one property per distinct heading. Read `materials[0].material` after login.

## Example

```javascript
// Run after the player enters the world.
PlayerEvents.loggedIn(event => {
	// Parse a row with two columns called material.
	const materials = CsvIO.parse('material,material\noak,spruce')
	console.info('Duplicate material ' + materials[0].material)
})
```

## What it does

The later value replaces the first one. Use unique headings to retain both cells.
