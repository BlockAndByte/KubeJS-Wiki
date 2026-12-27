---
title: Choose a map color from block state
topic_id: core.startup.block-dynamic-map
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-dynamic-map.example
section: Startup scripts
related:
  - core.startup.block-traits-translucent
  - core.startup.block-instrument
  - core.startup.block-traits-join
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).dynamicMapColor(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_dynamic_map'` | Registry name for the new entry. |
| `callback` | `state => { … }` | Chooses the block’s map colour at the current position. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_dynamic_map with the settings below.
	event.create('kubejs:block_dynamic_map').dynamicMapColor(state => 'grass')
})
```

### Example with optional settings

Replace `event.create('kubejs:block_dynamic_map')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_dynamic_map').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The function receives the state and always returns the grass color. The registered default state reports `8368696`.

For a constant color, [supply the map color directly](block-map.md).
