---
layout: wiki
title: "Replace motion with a vector"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	mob.setMotion(0.25, 0.5, -1)
	console.info(
		'entity-alias-vector ' + [mob.getMotionX(), mob.getMotionY(), mob.getMotionZ()].join(', ')
	)
})
```

## What it does

This example uses an unspawned chicken. The X, Y and Z motion values read back as `0.25, 0.5, -1`.
