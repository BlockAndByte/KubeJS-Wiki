---
title: Add motion to an entity
topic_id: core.server.entity-alias-add-vector
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-alias-add-vector.example
section: Server scripts
related:
  - core.server.entity-motion
  - core.server.entity-undead
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`mob.addMotion(x, y, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `0.5` | Change in velocity along this axis. |
| `y` | `0` | Change in velocity along this axis. |
| `z` | `1` | Change in velocity along this axis. |

Runs when the server finishes loading.

`mob.addMotion(0.5, 0, 1)` Supply the X, Y and Z velocity components in order.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	// Supply the X, Y and Z velocity components in order.
	mob.setMotion(0.25, 0.5, -1)
	// Supply the X, Y and Z velocity components in order.
	mob.addMotion(0.5, 0, 1)
	console.info(
		'entity-alias-add-vector ' +
			[mob.motionX, mob.motionY, mob.motionZ].join(', ')
	)
})
```

## What it does

The example adds the second velocity vector to the first on an unspawned chicken. The result is `0.75, 0.5, 0`.
