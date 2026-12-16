---
layout: wiki
title: "Read the horizontal facing"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	mob.setYaw(90)
	console.info('entity-alias-face ' + mob.getHorizontalFacing().name())
})
```

## What it does

This example uses an unspawned chicken. At yaw 90 the horizontal facing is west.
