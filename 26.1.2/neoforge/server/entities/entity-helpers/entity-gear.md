---
title: Set and read equipment
topic_id: core.server.entity-gear
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-gear.example
section: Server scripts
related:
  - core.server.entity-alias-forge
  - core.server.entity-alias-vector
  - core.server.entity-alias-body-yaw
  - core.server.entity-position
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the overworld result in level.
	const level = event.server.overworld()
	// Create the entity used by this example.
	// X, y, z.
	const mob = level.getBlock(0, 0, 0).createEntity('minecraft:chicken')
	// Slot, stack.
	mob.setItemSlot('head', Item.of('minecraft:iron_helmet'))
	console.info('entity-gear ' + mob.getItemBySlot('head').id)
})
```

## What it does

This example uses an unspawned chicken. The head slot returns an iron helmet after the assignment.
