---
layout: wiki
title: "Check the undead entity type tag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the values result in undead.
	const undead = Registry.of('minecraft:entity_type').getValues('#minecraft:undead')
	console.info(
		'entity-undead ' +
			(undead.contains('minecraft:chicken') + ' / ' + undead.contains('minecraft:zombie'))
	)
})
```

## What it does

Checks vanilla entity type holders against the undead tag. The chicken returns `false` and the zombie returns `true`.
