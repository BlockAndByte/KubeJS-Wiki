---
layout: wiki
title: "Set maximum health"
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
	mob.getAttribute('minecraft:max_health').setBaseValue(12)
	console.info('entity-health-limit ' + mob.getMaxHealth())
})
```

## What it does

This example uses an unspawned chicken. Setting the base maximum health attribute to 12 makes the chicken report 12 maximum health.
