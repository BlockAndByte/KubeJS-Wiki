---
title: Set block friction
topic_id: core.startup.block-friction
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-friction.example
section: Startup scripts
related:
  - core.startup.block-resistance
  - core.startup.block-hardness
  - core.startup.block-falling-color
  - core.startup.block-speed
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).slipperiness(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_friction'` | Registry name for the new entry. |
| `value` | `0.93` | Controls how easily entities slide across the block. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_friction with the settings below.
	event.create('kubejs:block_friction').slipperiness(0.93)
})
```

### Example with optional settings

Replace `event.create('kubejs:block_friction')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_friction').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Sets the block’s friction to approximately 0.93. The default block measured 0.6.
