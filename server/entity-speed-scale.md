---
layout: wiki
title: "Scale base movement speed"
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
	// Store the attribute result in speed.
	const speed = mob.getAttribute('minecraft:movement_speed')
	speed.setBaseValue(0.25)
	// Load the AttributeModifier Java class.
	const Modifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
	speed.addTransientModifier(new Modifier('kubejs:example_speed', 0.5, 'add_multiplied_base'))
	console.info('entity-speed-scale ' + speed.getValue())
})
```

## What it does

This example uses an unspawned chicken. The base multiplier adds 50% of 0.25. The resulting speed is 0.375.
