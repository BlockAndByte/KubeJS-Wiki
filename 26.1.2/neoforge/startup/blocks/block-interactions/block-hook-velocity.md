---
title: Set vertical velocity after landing
topic_id: core.startup.block-hook-velocity
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-velocity.example
section: Startup scripts
related:
  - core.startup.block-hook-bouncy
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).afterFallenOn(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_velocity'` | Registry name for the new entry. |
| `callback` | `ctx => { … }` | Handles the entity after it lands on the block. |

`ctx.setVelocity(x, y, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `0` | Velocity component along this axis. |
| `y` | `0.75` | Velocity component along this axis. |
| `z` | `0` | Velocity component along this axis. |

`ctx.setVelocity(x, y, z)` sets the three velocity components after landing. The example sets only the vertical component above zero.

`ctx.setVelocity(0, 0.75, 0)` Velocity, y velocity, z velocity.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_velocity with the settings below.
	// Velocity, y velocity, z velocity.
	event.create('kubejs:block_hook_velocity').afterFallenOn(ctx => ctx.setVelocity(0, 0.75, 0))
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hook_velocity')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_velocity').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The landing callback set vertical velocity to 0.75.
