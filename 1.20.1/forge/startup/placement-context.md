---
title: "Read the placement context"
topic_id: core.startup.placement-context
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.placement-context.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/placement-context.js`

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).waterlogged().placementState(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'grate'` | Registry name for the new entry. |
| `callback` | `ctx => { … }` | Returns the state used when this block is placed. |

`ctx.waterlogged()`

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	event
		.create('grate')
		.waterlogged()
		.placementState(ctx => {
			ctx.waterlogged()
			console.info(
				'context ' +
					[
						ctx.clickedPos.x,
						ctx.clickedPos.y,
						ctx.clickedFace,
						ctx.item.id,
						ctx.player != null,
						ctx.isInside(),
						ctx.isInWater()
					].join('/')
			)
			console.info(
				'placement ' +
					[
						ctx.clickedPos.x,
						ctx.canPlace(),
						ctx.isReplacingSelf(),
						ctx.isSecondaryUseActive(),
						ctx.nearestLookingDirections.length
					].join('/')
			)
		})
})
```

### Example with optional settings

Replace `event.create('grate')` with the following expression. Keep the rest of the chain in place.

`event.create('grate').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

In the `placementState` callback, `ctx.clickedPos` identified the destination above the stone base. Both placements returned up for `ctx.clickedFace`, the grate for `ctx.item.id`, a player for `ctx.player` and six entries in `ctx.nearestLookingDirections`. With the player crouching, both callback objects reported secondary use, the top face and a target at Y 80. The player, level, six directions and held birch planks matched in both.
