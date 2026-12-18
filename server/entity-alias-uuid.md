---
layout: wiki
title: "Read an entity UUID"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	console.info('entity-alias-uuid ' + (mob.uuid.toString() === String(mob.stringUuid)))
})
```

## What it does

This example uses an unspawned chicken. The UUID object and the string UUID agree.
