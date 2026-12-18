---
layout: wiki
title: "Set entity yaw"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	mob.yaw = 45
	console.info('entity-alias-yaw ' + mob.yaw)
})
```

## What it does

This example uses an unspawned chicken. The new yaw is 45 degrees.
