---
layout: wiki
title: "Read a tag\u2019s values and keys"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in items.
	const items = Registry.of('minecraft:item')
	// Store the values result in planks.
	const planks = items.getValues('#minecraft:planks')
	console.info(
		'reg-values ' +
			[
				planks.getKeys().size(),
				planks.getValues().size(),
				planks.iterator().hasNext(),
				planks.holders().size()
			].join(' / ')
	)
})
```

## What it does

Counts the keys, values and underlying holders in the planks tag. All three sizes matched and the iterator had an entry.
