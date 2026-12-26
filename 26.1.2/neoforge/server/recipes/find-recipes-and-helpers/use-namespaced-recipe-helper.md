---
title: Use a namespaced recipe helper
topic_id: core.server.use-namespaced-recipe-helper
kind: guide
folders:
  - server_scripts
examples:
  - core.server.use-namespaced-recipe-helper.example
section: Server scripts
related:
  - core.server.look-up-recipe-helper
  - core.server.for-each-recipe
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `event.recipes.minecraft.smelting` with the vanilla smooth stone recipe. The script removes the existing entry and registers it again under the same vanilla recipe ID.

## Syntax

`event.recipes.minecraft.smelting(output, input).xp(xp).cookingTime(ticks).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:smooth_stone'` | Item or stack produced by the recipe. |
| `input` | `'minecraft:stone'` | Ingredient to process. |
| `xp` | `0.1` | Experience awarded by the recipe. |
| `ticks` | `200` | Number of ticks needed to finish cooking. |
| `id` | `id` | Sets the recipe identifier. |

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`event.recipes.minecraft.smelting(output, input)` selects smelting from the Minecraft namespace.

Runs while recipes are being built.

`event.recipes.minecraft.smelting('minecraft:smooth_stone', 'minecraft:stone')` Output, input.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:smooth_stone'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Recipes using the values below.
	// Output, input.
	event.recipes.minecraft.smelting(
		'minecraft:smooth_stone',
		'minecraft:stone'
	).xp(0.1).cookingTime(200).id(id)
})
```

## Recipe preview

{% include recipes.html ids="smooth_stone" %}

## What it does

Smelts one stone into one smooth stone.

## Modifiers

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="cooking" %}
