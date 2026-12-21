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

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'quick_crop'` | The registry name for the new entry. |
| `type` | `'crop'` | Selects the builder type. |

Builder calls in order — `.age(4)`, `.crop('minecraft:carrot')`, `.growTick(ctx => 26)`, `.bonemeal(ctx => 2)`.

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

## What it does

On a random tick the first crop gained one age level. Bonemeal added two levels at a time, stopping at age four. Returning zero in both callbacks kept the second crop at age zero. The survival callbacks always allow the first crop and always reject the second. Calling randomTick returned the crop builder unchanged. The log directed the script to growTick instead.
