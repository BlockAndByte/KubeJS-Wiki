---
title: Set base movement speed
topic_id: core.server.entity-speed-base
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-speed-base.example
section: Server scripts
related:
  - core.startup.attribute-range
  - core.startup.attribute-negative
  - core.startup.attribute-neutral
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`event.server.overworld()`

Runs when the server finishes loading.

`event.server.overworld()` Returns the server’s Overworld.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Choose the overworld.
	const level = event.server.overworld()
	// Create the entity used by this example.
	// X, y, z.
	const mob = level.getBlock(0, 0, 0).createEntity('minecraft:chicken')
	mob.getAttribute('minecraft:movement_speed').baseValue = 0.25
	console.info('entity-speed-base ' + mob.getAttribute('minecraft:movement_speed').baseValue)
})
```

## What it does

This example uses an unspawned chicken. The movement speed attribute reports a base value of `0.25`.
