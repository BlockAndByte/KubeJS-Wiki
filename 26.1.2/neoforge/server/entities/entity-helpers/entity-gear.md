---
title: Set and read equipment
topic_id: core.server.entity-gear
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-gear.example
section: Server scripts
related:
  - core.server.entity-alias-forge
  - core.server.entity-alias-vector
  - core.server.entity-alias-body-yaw
  - core.server.entity-position
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Item.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:iron_helmet'` | Item ID or stack used to create the stack. |

Runs when the server finishes loading.

`mob.setItemSlot('head', Item.of('minecraft:iron_helmet'))` Slot, stack.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Choose the overworld.
	const level = event.server.overworld()
	// Create the entity used by this example.
	// X, y, z.
	const mob = level.getBlock(0, 0, 0).createEntity('minecraft:chicken')
	// Slot, stack.
	mob.setItemSlot('head', Item.of('minecraft:iron_helmet'))
	console.info('entity-gear ' + mob.getItemBySlot('head').id)
})
```

## What it does

This example uses an unspawned chicken. The head slot returns an iron helmet after the assignment.
