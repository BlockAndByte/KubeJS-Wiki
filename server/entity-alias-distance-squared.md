---
layout: wiki
title: "Measure squared entity distance"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	// Create the entity used by this example.
	const cow = event.server.overworld().createEntity('minecraft:cow')
	mob.setPos(0, 64, 0)
	cow.setPos(3, 64, 4)
	console.info('entity-alias-distance-squared ' + mob.distanceToEntitySqr(cow))
})
```

## What it does

This example uses an unspawned chicken. The squared distance between the two entities is 25.
