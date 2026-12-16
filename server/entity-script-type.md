---
layout: wiki
title: "Read an entity script type"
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
	console.info('entity-script-type ' + mob.getScriptType().name())
})
```

## What it does

This example uses an unspawned chicken. The entity reports the `SERVER` script type.
