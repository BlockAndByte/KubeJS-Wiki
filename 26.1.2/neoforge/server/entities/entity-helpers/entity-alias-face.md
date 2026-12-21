---
title: Read the horizontal facing
topic_id: core.server.entity-alias-face
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-alias-face.example
section: Server scripts
related:
  - core.server.entity-alias-source-direct
  - core.server.entity-alias-registry-type
  - core.server.entity-alias-forge
  - core.server.entity-alias-vector
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Set `mob.yaw` in degrees. Read the name of `mob.horizontalFacing` to check the direction.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	mob.yaw = 90
	console.info('entity-alias-face ' + mob.horizontalFacing.name())
})
```

## What it does

This example uses an unspawned chicken. At yaw 90 the horizontal facing is west.
