---
layout: wiki
title: "Compare entity teams"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	// Create the entity used by this example.
	const other = event.server.overworld().createEntity('minecraft:cow')
	console.info('entity-alias-same-team ' + mob.isOnSameTeam(other))
})
```

## What it does

This example uses an unspawned chicken. Two entities with no team assigned returned `false`.
