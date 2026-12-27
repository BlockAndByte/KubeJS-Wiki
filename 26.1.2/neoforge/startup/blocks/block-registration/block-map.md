---
title: Set a map color
topic_id: core.startup.block-map
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-map.example
section: Startup scripts
related:
  - core.startup.block-jump
  - core.startup.block-speed
  - core.startup.block-dynamic-map
  - core.startup.block-resistance
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).mapColor(mapColor)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_map'` | Registry name for the new entry. |
| `mapColor` | `'grass'` | Colour representing the block on a map. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_map with the settings below.
	event.create('kubejs:block_map').mapColor('grass')
})
```

### Example with optional settings

Replace `event.create('kubejs:block_map')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_map').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The default state reports the grass map color, `8368696`.

The grass base color is `#7FB238` in hexadecimal. For a color chosen by a callback, see [dynamic map color](block-dynamic-map.md).
