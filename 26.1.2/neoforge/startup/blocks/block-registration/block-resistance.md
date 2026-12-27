---
title: Set blast resistance
topic_id: core.startup.block-resistance
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-resistance.example
section: Startup scripts
related:
  - core.startup.block-friction
  - core.startup.block-hardness
  - core.startup.block-speed
  - core.startup.block-map
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).resistance(resistance)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_resistance'` | Registry name for the new entry. |
| `resistance` | `12` | Resistance to explosion damage. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_resistance with the settings below.
	event.create('kubejs:block_resistance').resistance(12)
})
```

### Example with optional settings

Replace `event.create('kubejs:block_resistance')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_resistance').hardness(2).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The registered block reports a blast resistance of 12.
