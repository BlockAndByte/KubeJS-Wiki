---
layout: wiki
title: "Read the direct entity"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	// Store the mob attack result in source.
	const source = mob.damageSources().mobAttack(mob)
	console.info('entity-alias-source-direct ' + (source.getImmediate() === mob))
})
```

## What it does

This example uses an unspawned chicken. The immediate entity of this direct damage source is the chicken. The script applies no damage.
