---
layout: wiki
title: "Add motion to an entity"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	mob.setMotion(0.25, 0.5, -1)
	mob.addMotion(0.5, 0, 1)
	console.info(
		'entity-alias-add-vector ' +
			[mob.getMotionX(), mob.getMotionY(), mob.getMotionZ()].join(', ')
	)
})
```

## What it does

This example uses an unspawned chicken. Adds the second vector to the first. The result is `0.75, 0.5, 0`.
