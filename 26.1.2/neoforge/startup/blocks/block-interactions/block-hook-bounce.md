---
title: Bounce after landing
topic_id: core.startup.block-hook-bounce
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-bounce.example
section: Startup scripts
related:
  - core.startup.block-hook-replace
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
| `id` | `'kubejs:block_hook_bounce'` | Registry name for the new entry. |
| `callback` | `ctx => { … }` | Handles the entity after it lands on the block. |

`ctx.bounce(factor)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `factor` | `0.5` | Multiplier applied to the original value. |

Use `ctx.bounce(factor)` inside `.afterFallenOn(callback)` to reverse the downward motion at half speed.

`ctx.bounce(0.5)` Register kubejs:block_hook_bounce with the settings below.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_bounce with the settings below.
	event.create('kubejs:block_hook_bounce').afterFallenOn(ctx => ctx.bounce(0.5))
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hook_bounce')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_bounce').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The callback changed vertical velocity from −1 to 0.5.
