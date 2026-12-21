---
title: Set maximum health
topic_id: core.server.entity-health-limit
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-health-limit.example
section: Server scripts
related:
  - core.server.entity-rotate
  - core.server.entity-alias-yaw
  - core.server.entity-alias-snap
  - core.server.entity-swing
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Set `baseValue` on the maximum health attribute and read `mob.maxHealth` to check the new limit.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Choose the overworld.
	const level = event.server.overworld()
	// Create the entity used by this example.
	// X, y, z.
	const mob = level.getBlock(0, 0, 0).createEntity('minecraft:chicken')
	mob.getAttribute('minecraft:max_health').baseValue = 12
	console.info('entity-health-limit ' + mob.maxHealth)
})
```

## What it does

This example uses an unspawned chicken. Setting the base maximum health attribute to 12 makes the chicken report 12 maximum health.
