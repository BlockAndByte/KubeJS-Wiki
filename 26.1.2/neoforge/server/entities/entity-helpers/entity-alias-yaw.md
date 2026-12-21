---
title: Set entity yaw
topic_id: core.server.entity-alias-yaw
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-alias-yaw.example
section: Server scripts
related:
  - core.server.entity-alias-pitch
  - core.server.entity-rotate
  - core.server.entity-health-limit
  - core.server.entity-alias-snap
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Assign the angle in degrees to `mob.yaw` and read the same property back.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	mob.yaw = 45
	console.info('entity-alias-yaw ' + mob.yaw)
})
```

## What it does

This example uses an unspawned chicken. The new yaw is 45 degrees.
