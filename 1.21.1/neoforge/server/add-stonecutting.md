---
title: "Add a stonecutting recipe"
topic_id: core.recipes.add-stonecutting
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-stonecutting.example1
---

Save this in `kubejs/server_scripts/add-stonecutting.js`. Restart Minecraft and open a world.

## Syntax

`event.stonecutting(output, input).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'2x minecraft:stone_slab'` | The resulting stack. |
| `input` | `'minecraft:stone'` | The ingredient to process. |
| `id` | `'kubejs:sample_stonecutting'` | Sets the recipe identifier. |

## Example

```javascript
// Add a stonecutting recipe when recipes load.
ServerEvents.recipes(event => {
	// Two slabs are the output and one stone block is the input.
	event.stonecutting('2x minecraft:stone_slab', 'minecraft:stone').id('kubejs:sample_stonecutting')
})
```

## What it does

The new recipe produces two stone slabs. Its ID is `kubejs:sample_stonecutting`. The vanilla recipe stays available.
