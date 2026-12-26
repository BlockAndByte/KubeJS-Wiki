---
title: Read a recipe’s cooking time in ticks
topic_id: core.server.guide-matches-time
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-matches-time.example
section: Server scripts
related:
  - core.server.guide-matches-key
  - core.server.guide-matches-type
  - core.server.recipe-ensure-id
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. The example assumes the vanilla recipe is present.

## Syntax

`recipe.get(key).intTicks()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'cookingtime'` | Selects the entry to read. |

`recipe.get(key).ticks()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'cookingtime'` | Selects the entry to read. |

`recipe.get(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'cookingtime'` | Selects the entry to read. |

`recipe.get('cookingtime')` returns a duration. Read its tick count to compare cooking times.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'Read a recipes cooking time in ticks (time) = ' + recipe.get('cookingtime').intTicks()
	)
})

// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'Read a recipes cooking time in ticks (long) = ' + recipe.get('cookingtime').ticks()
	)
})

// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'Read a recipes cooking time in ticks (units) = ' +
			(recipe.get('cookingtime').units.size() > 0)
	)
})
```

## What it does

Both tick getters return 200. The duration also exposes a nonempty list of units.

The vanilla recipes for smelting raw iron and raw copper also take 200 ticks each. [Check the recipe type](guide-matches-type.md) before looking for a cooking time.
