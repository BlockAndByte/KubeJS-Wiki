---
title: "Waterlog a block during placement"
topic_id: core.startup.placement-water
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.placement-water.example1
---

Save this in `kubejs/startup_scripts/placement-water.js`. Restart Minecraft and open a world.

## Syntax

`event.create(id).property(property).placementState(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'tidal_block'` | Registry name for the new entry. |
| `property` | `BlockProperties.WATERLOGGED` | State property to add to the block. |
| `callback` | `state => { … }` | Returns the state used when this block is placed. |

`state.waterlogged()`

`state.waterlogged()` reads the fluid at the placement position. Add `BlockProperties.WATERLOGGED` before the callback.

## Example

```javascript
// Register a block that reads the water at its placement position.
StartupEvents.registry('block', event => {
	// Add the waterlogged property before setting the placement callback.
	event.create('tidal_block')
		.property(BlockProperties.WATERLOGGED)
		.placementState(state => state.waterlogged())
})
```

### Example with optional settings

Replace `event.create('tidal_block')` with the following expression. Keep the rest of the chain in place.

`event.create('tidal_block').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The tidal block was waterlogged when placed in water and dry when placed in air. The separate `waterlogged(true)` overload sets the flag even in air.
