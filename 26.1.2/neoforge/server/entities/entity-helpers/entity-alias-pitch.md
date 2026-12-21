---
title: Set entity pitch
topic_id: core.server.entity-alias-pitch
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-alias-pitch.example
section: Server scripts
related:
  - core.server.entity-alias-body-yaw
  - core.server.entity-position
  - core.server.entity-rotate
  - core.server.entity-alias-yaw
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Assign the angle in degrees to `mob.pitch` and read the same property back.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	mob.pitch = 30
	console.info('entity-alias-pitch ' + mob.pitch)
})
```

## What it does

This example uses an unspawned chicken. The new pitch is 30 degrees.
