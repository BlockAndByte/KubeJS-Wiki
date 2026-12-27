---
title: "Add a shaped recipe"
topic_id: core.recipes.add-shaped
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-shaped.example1
---

Save this in `kubejs/server_scripts/add-shaped.js`. Restart Minecraft and open a world.

## Syntax

`event.shaped(output, pattern, key).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:diamond_pickaxe'` | The item the player crafts. |
| `pattern` | `[ 'DDD', ' S ', ' S ' ]` | Each string is one row, from top to bottom. Spaces leave slots empty. |
| `key` | `{ D: 'minecraft:diamond', S: 'minecraft:stick' }` | Each letter stands for one ingredient in the pattern. |
| `id` | `'kubejs:diamond_pickaxe'` | Sets the recipe identifier. |

## Example

```javascript
// Update crafting recipes when the server loads them.
ServerEvents.recipes(event => {
	// Remove the original diamond pickaxe recipe.
	event.remove({ id: 'minecraft:diamond_pickaxe' })
	// Supply the output, the pattern rows and the ingredient key.
	event.shaped(
		'minecraft:diamond_pickaxe',
		[
			'DDD',
			' S ',
			' S '
		],
		{
			D: 'minecraft:diamond',
			S: 'minecraft:stick'
		}
	).id('kubejs:diamond_pickaxe')
})
```

### Example with optional settings

Change the recipe ending from `.id('kubejs:diamond_pickaxe')` to `.group('garden').noMirror().id('kubejs:diamond_pickaxe')`. The group name is `garden`. Recipes can share a group while keeping distinct IDs. The grid must match the given orientation.

## What it does

The script replaces the vanilla diamond pickaxe recipe with the same pattern under a new ID. The chained `.id('kubejs:diamond_pickaxe')` sets the recipe ID. The item ID stays `minecraft:diamond_pickaxe`.

## Related tasks

- [Define a JSON recipe](custom-shapeless.md)
