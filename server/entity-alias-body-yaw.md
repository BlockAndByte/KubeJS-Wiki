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
	mob.setBodyYaw(60)
	console.info('entity-alias-body-yaw ' + mob.getBodyYaw())
})
```

## What it does

This example uses an unspawned chicken. The body yaw is 60 degrees.
