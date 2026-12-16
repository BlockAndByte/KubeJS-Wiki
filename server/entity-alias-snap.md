---
layout: wiki
title: "Snap an entity to a block position"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	mob.snapToBlockPos(new BlockPos(3, 66, 5), 90, 30)
	console.info(
		'entity-alias-snap ' +
			[mob.getX(), mob.getY(), mob.getZ(), mob.getYaw(), mob.getPitch()].join(', ')
	)
})
```

## What it does

This example uses an unspawned chicken. The chicken moves to the horizontal center of the block at `(3.5, 66, 5.5)` with yaw 90 and pitch 30.
