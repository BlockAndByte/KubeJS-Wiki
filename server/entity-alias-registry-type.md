---
layout: wiki
title: "Read the entity type object"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	console.info(
		'entity-alias-registry-type ' +
			Registry.of('minecraft:entity_type').getId(mob.getEntityType())
	)
})
```

## What it does

This example uses an unspawned chicken. The registry resolves the entity type to `minecraft:chicken`.
