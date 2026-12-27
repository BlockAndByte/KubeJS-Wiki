---
title: Set a movement speed factor
topic_id: core.startup.block-speed
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-speed.example
section: Startup scripts
related:
  - core.startup.block-jump
  - core.startup.block-map
  - core.startup.block-resistance
  - core.startup.block-friction
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).speedFactor(speedFactor)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_speed'` | Registry name for the new entry. |
| `speedFactor` | `0.65` | Movement speed multiplier while on the block. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_speed with the settings below.
	event.create('kubejs:block_speed').speedFactor(0.65)
})
```

### Example with optional settings

Replace `event.create('kubejs:block_speed')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_speed').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Sets the block’s movement speed factor to approximately 0.65.
