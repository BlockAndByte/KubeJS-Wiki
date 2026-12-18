---
layout: wiki
title: "Set body yaw"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	mob.bodyYaw = 60
	console.info('entity-alias-body-yaw ' + mob.bodyYaw)
})
```

## What it does

This example uses an unspawned chicken. The body yaw is 60 degrees.
