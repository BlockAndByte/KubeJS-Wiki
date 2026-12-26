---
title: "Keep empty columns in a pattern"
topic_id: core.recipes.no-shrink
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.no-shrink.example1
---

Save this in `kubejs/server_scripts/no-shrink.js` and start the server or reopen the world.

## Syntax

`event.shaped(output, pattern, key).noShrink().id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:iron_hoe'` | Item or stack produced by the recipe. |
| `pattern` | `[ 'II ', ' S ', ' S ' ]` | Rows of the crafting grid, starting at the top. |
| `key` | `{ I: 'minecraft:iron_ingot', S: 'minecraft:stick' }` | Maps each pattern letter to an ingredient. |
| `id` | `'minecraft:iron_hoe'` | Sets the recipe identifier. |

`noShrink()` keeps empty rows and columns at the edges of the pattern. The space after the two ingots is part of the three-column recipe.

## Example

```javascript
// Keep the empty third column of the iron hoe pattern.
ServerEvents.recipes(event => {
	// Replace the vanilla iron hoe recipe.
	event.remove({ id: 'minecraft:iron_hoe' })
	// Supply the iron hoe, the three pattern rows and their ingredient key.
	event.shaped(
		'minecraft:iron_hoe',
		[
			'II ',
			' S ',
			' S '
		],
		{ I: 'minecraft:iron_ingot', S: 'minecraft:stick' }
	).noShrink().id('minecraft:iron_hoe')
})
```

## What it does

Both the original and mirrored patterns matched with the sticks in the center column. A handle on the left or right edge failed to match.
