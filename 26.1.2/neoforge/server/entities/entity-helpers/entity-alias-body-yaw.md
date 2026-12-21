---
title: Set body yaw
topic_id: core.server.entity-alias-body-yaw
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-alias-body-yaw.example
section: Server scripts
related:
  - core.server.entity-alias-vector
  - core.server.entity-gear
  - core.server.entity-position
  - core.server.entity-alias-pitch
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Assign the angle in degrees to `mob.bodyYaw` and read the same property back.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	mob.bodyYaw = 60
	console.info('entity-alias-body-yaw ' + mob.bodyYaw)
})
```

## What it does

This example uses an unspawned chicken. The body yaw is 60 degrees.
