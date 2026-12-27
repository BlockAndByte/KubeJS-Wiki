---
title: "Add a shaped recipe"
topic_id: core.recipes.add-shaped
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-shaped.example1
---

Save this in `kubejs/server_scripts/add-shaped.js`. Start the server.

## Syntax

`event.shaped(output, pattern, key).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:diamond_hoe'` | The item or stack produced by the recipe. |
| `pattern` | `['DD', ' S', ' S']` | Rows from top to bottom. Each space leaves a slot empty. |
| `key` | `{ D: 'minecraft:diamond', S: 'minecraft:stick' }` | Maps each letter in the pattern to an ingredient. |
| `id` | `'kubejs:probe_hoe'` | Sets the recipe identifier. |

`.id('kubejs:probe_hoe')` — Sets the recipe ID.

## Example

```javascript
// Replace the vanilla hoe recipe during recipe loading.
ServerEvents.recipes(event => {
	// Remove the old recipe by ID.
	event.remove({ id: 'minecraft:diamond_hoe' })
	// Pass the output, the three rows and the ingredient key.
	event.shaped('minecraft:diamond_hoe', ['DD', ' S', ' S'], {
		D: 'minecraft:diamond',
		S: 'minecraft:stick'
	}).id('kubejs:probe_hoe')
})
```

### Example with optional settings

Change the recipe ending from `.id('kubejs:probe_hoe')` to `.group('garden').noMirror().id('kubejs:probe_hoe')`. The group name is `garden`. Recipes can share a group while keeping distinct IDs. The grid must match the given orientation.

## What it does

Place two diamonds across the top and two sticks below the right diamond. The script replaces `minecraft:diamond_hoe` with `kubejs:probe_hoe` as the recipe ID. The output item stays `minecraft:diamond_hoe`. The diamond pickaxe recipe remains available.
