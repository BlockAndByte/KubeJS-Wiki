---
title: Enable waterlogging
topic_id: core.startup.block-water
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-water.example
section: Startup scripts
related:
  - core.startup.block-suffocation
  - core.startup.block-conduction
  - core.startup.block-traits-thin
  - core.startup.block-traits-box
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).waterlogged()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_water'` | Registry name for the new entry. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_water with the settings below.
	event.create('kubejs:block_water').waterlogged()
})
```

### Example with optional settings

Replace `event.create('kubejs:block_water')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_water').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Adds the `waterlogged` property to the registered block state.
