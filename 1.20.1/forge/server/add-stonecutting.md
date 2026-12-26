---
title: "Cut stone slabs"
topic_id: core.recipes.add-stonecutting
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-stonecutting.example1
---

Save this in `kubejs/server_scripts/add-stonecutting.js`. Start the server.

## Syntax

`event.stonecutting(output, input).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'2x minecraft:stone_slab'` | The item or stack produced by the recipe. |
| `input` | `'minecraft:stone'` | The ingredient to process. |
| `id` | `'kubejs:slab'` | Sets the recipe identifier. |

`.id('kubejs:slab')` — Sets the recipe ID.

## Example

```javascript
// Register a stonecutter recipe.
ServerEvents.recipes(event => {
	// Give the counted result followed by the input.
	event.stonecutting('2x minecraft:stone_slab', 'minecraft:stone').id('kubejs:slab')
})
```

## What it does

This script adds a recipe under a new ID and leaves the vanilla recipe in place. One stone matched and produced two stone slabs. Dirt did not match.
