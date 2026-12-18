---
layout: wiki
title: "Read duplicate CSV column names"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Check which value survives when two columns share a name.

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
