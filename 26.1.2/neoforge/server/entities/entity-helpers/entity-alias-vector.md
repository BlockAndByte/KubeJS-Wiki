---
title: Replace motion with a vector
topic_id: core.server.entity-alias-vector
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-alias-vector.example
section: Server scripts
related:
  - core.server.entity-alias-face
  - core.server.entity-alias-forge
  - core.server.entity-gear
  - core.server.entity-alias-body-yaw
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`mob.setMotion(x, y, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `0.25` | New velocity along this axis. |
| `y` | `0.5` | New velocity along this axis. |
| `z` | `-1` | New velocity along this axis. |

Runs when the server finishes loading.

`mob.setMotion(0.25, 0.5, -1)` Supply the X, Y and Z velocity components in order.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	// Supply the X, Y and Z velocity components in order.
	mob.setMotion(0.25, 0.5, -1)
	console.info(
		'entity-alias-vector ' + [mob.motionX, mob.motionY, mob.motionZ].join(', ')
	)
})
```

## What it does

This example uses an unspawned chicken. The X, Y and Z motion values read back as `0.25, 0.5, -1`.
