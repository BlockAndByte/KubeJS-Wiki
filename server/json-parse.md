---
layout: wiki
title: "Read JSON text"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the raw identifier for use below.
	const raw = '{"item":"minecraft:diamond_hoe","count":1}'
	// Store the parse raw result in value.
	const value = JsonIO.parseRaw(raw)
	console.info(
		'json-parse ' +
			[
				JsonIO.parse(raw).item,
				JsonIO.toObject(value).count,
				JsonIO.toString(value),
				JsonIO.toPrettyString(value).includes('\n')
			].join(' / ')
	)
})
```

## What it does

Parses the item ID and count, converts the raw JSON back to a compact string and checks that the pretty version contains a line break.
