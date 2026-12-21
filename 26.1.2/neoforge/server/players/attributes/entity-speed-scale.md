---
title: Scale base movement speed
topic_id: core.server.entity-speed-scale
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-speed-scale.example
section: Server scripts
related:
  - core.startup.attribute-sync
  - core.startup.register-a-player-attribute
  - core.server.entity-speed-total
  - core.startup.attribute-filter
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Create a transient modifier with `new Modifier(id, amount, operation)`. The log reads `speed.value` after applying the modifier to the chicken’s movement speed.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Choose the overworld.
	const level = event.server.overworld()
	// Create the entity used by this example.
	// X, y, z.
	const mob = level.getBlock(0, 0, 0).createEntity('minecraft:chicken')
	// Look up the mob’s movement speed attribute.
	const speed = mob.getAttribute('minecraft:movement_speed')
	speed.baseValue = 0.25
	// Load the AttributeModifier Java class.
	const Modifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
	// ID, amount, operation.
	speed.addTransientModifier(new Modifier('kubejs:example_speed', 0.5, 'add_multiplied_base'))
	console.info('entity-speed-scale ' + speed.value)
})
```

## What it does

This example uses an unspawned chicken. The base multiplier adds 50% of 0.25. The resulting speed is 0.375.
