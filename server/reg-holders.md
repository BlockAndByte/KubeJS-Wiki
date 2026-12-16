---
layout: wiki
title: "Read the registry behind a tag"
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
		'reg-holders ' +
			[planks.registry().key().identifier(), planks.holders().size() === planks.size()].join(
				' / '
			)
	)
})
```

## What it does

The planks tag belongs to the item registry. Its holder count matched its size.
