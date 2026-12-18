---
title: Add to movement speed
topic_id: core.server.entity-speed-add
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-speed-add.example
section: Server scripts
related:
  - core.server.player-attribute
  - core.startup.attribute-category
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
	// Store the attribute result in speed.
	const speed = mob.getAttribute('minecraft:movement_speed')
	speed.baseValue = 0.25
	// Load the AttributeModifier Java class.
	const Modifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
	// ID, amount, operation.
	speed.addTransientModifier(new Modifier('kubejs:example_speed', 0.5, 'add_value'))
	console.info('entity-speed-add ' + speed.value)
})
```

## What it does

This example uses an unspawned chicken. Adds 0.5 to the base value of 0.25. The resulting movement speed is 0.75.
