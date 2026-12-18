---
title: Add motion to an entity
topic_id: core.server.entity-alias-add-vector
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-alias-add-vector.example
section: Server scripts
related:
  - core.server.entity-motion
  - core.server.entity-undead
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	// Velocity, y velocity, z velocity.
	mob.setMotion(0.25, 0.5, -1)
	// Velocity, y velocity, z velocity.
	mob.addMotion(0.5, 0, 1)
	console.info(
		'entity-alias-add-vector ' +
			[mob.motionX, mob.motionY, mob.motionZ].join(', ')
	)
})
```

## What it does

This example uses an unspawned chicken. Adds the second vector to the first. The result is `0.75, 0.5, 0`.
