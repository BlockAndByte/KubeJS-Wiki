---
title: "Set crop growth and fertilizer gains"
topic_id: core.startup.crop-growth
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.crop-growth.example1
---

Save this in `kubejs/startup_scripts/crop-growth.js`. Restart the server.

## Syntax

`event.create(id, type).age(age).crop(item).growTick(callback).bonemeal(callback).survive(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'quick_crop'` | The registry name for the new entry. |
| `type` | `'crop'` | Selects the builder type. |
| `age` | `4` | Highest growth stage to register for the crop. |
| `item` | `'minecraft:carrot'` | Item harvested from the crop. |
| `growTick.callback` | `ctx => { … }` | Handles a growth tick for the crop. |
| `bonemeal.callback` | `ctx => { … }` | Handles the application of bone meal to the crop. |
| `survive.callback` | `(state, level, pos) => { … }` | Returns whether the crop can remain at this position. |

## Example

```javascript
// Choose the block registry and supply its callback.
StartupEvents.registry('block', event => {
	// Set the ID and crop type for a carrot crop.
	event.create('quick_crop', 'crop').age(4).crop('minecraft:carrot')
		.growTick(ctx => 26)
		.bonemeal(ctx => 2)
		// Accept the current state, level and position on every surface.
		.survive((state, level, pos) => true)
	// Set the ID and crop type for a potato crop.
	event.create('slow_crop', 'crop').age(4).crop('minecraft:potato')
		.growTick(ctx => 0)
		.bonemeal(ctx => 0)
		// Reject every state, level and position.
		.survive((state, level, pos) => false)
})
```

### Example with optional settings

Replace `event.create('quick_crop', 'crop')` with the following expression. Keep the rest of the chain in place.

`event.create('quick_crop', 'crop').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

On a random tick the first crop gained one age level. Bonemeal added two levels at a time, stopping at age four. Returning zero in both callbacks kept the second crop at age zero. The survival callbacks always allow the first crop and always reject the second. Calling randomTick returned the crop builder unchanged. The log directed the script to growTick instead.
