---
layout: wiki
title: "Count registered items"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in items.
	const items = Registry.of('minecraft:item')
	console.info(
		'reg-size ' +
			[
				items.getEntrySet().size(),
				items.getValueMap().size(),
				items.getValues().size(),
				items.getKeys().size(),
				items.iterator().hasNext()
			].join(' / ')
	)
})
```

## What it does

The entry set, value map, value list and key set had equal sizes. The iterator had an entry. Counts depend on your mods.
