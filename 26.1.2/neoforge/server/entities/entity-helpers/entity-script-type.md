---
title: Read an entity script type
topic_id: core.server.entity-script-type
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-script-type.example
section: Server scripts
related:
  - core.server.entity-teleport
  - core.server.entity-name
  - core.server.entity-alias-uuid
  - core.server.entity-nbt
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`mob.scriptType.name()`

Read `mob.scriptType.name()` to identify the script side for this entity.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Choose the overworld.
	const level = event.server.overworld()
	// Create the entity used by this example.
	// X, y, z.
	const mob = level.getBlock(0, 0, 0).createEntity('minecraft:chicken')
	console.info('entity-script-type ' + mob.scriptType.name())
})
```

## What it does

This example uses an unspawned chicken. The entity reports the `SERVER` script type.
