---
layout: wiki
title: "Set and read equipment"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the overworld result in level.
	const level = event.server.overworld()
	// Create the entity used by this example.
	const mob = level.getBlock(0, 0, 0).createEntity('minecraft:chicken')
	mob.setItemSlot('head', Item.of('minecraft:iron_helmet'))
	console.info('entity-gear ' + mob.getItemBySlot('head').id)
})
```

## What it does

This example uses an unspawned chicken. The head slot returns an iron helmet after the assignment.
