---
layout: wiki
title: "Read a composting chance"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in items.
	const items = Registry.of('minecraft:item')
	// Store the data map result in compost.
	const compost = items.getDataMap('neoforge:compostables')
	console.info(
		'data-compost ' +
			[
				compost.get(items.get('minecraft:apple')).chance(),
				compost.get(items.get('minecraft:diamond_hoe')) == null
			].join(' / ')
	)
})
```

## What it does

An apple had about a 65% chance to raise the compost level. The diamond hoe returned no entry. Check for a missing value before reading its chance in a modified pack.
