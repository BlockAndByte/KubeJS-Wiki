---
title: Fill all three gem cutting slots
topic_id: addon.apotheosisjs.apotheosisjs-cut-book
kind: guide
addon_id: apotheosisjs
folders:
  - server_scripts
examples:
  - addon.apotheosisjs.apotheosisjs-cut-book.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Adapt the vanilla book recipe for a custom gem cutting recipe.

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`event.recipes.apotheosis.basic_gem_cutting(output, base, top, left, right).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:book'` | Item or stack produced by the recipe. |
| `base` | `'minecraft:leather'` | Ingredient placed in the base slot of the cutting table. |
| `top` | `['minecraft:paper']` | Ingredients accepted in the top slot. |
| `left` | `['minecraft:paper']` | Ingredients accepted in the left slot. |
| `right` | `['minecraft:paper']` | Ingredients accepted in the right slot. |
| `id` | `'kubejs:cut_book'` | Recipe ID used to look up or replace this recipe. |

Runs while recipes are being built.

`event.recipes.apotheosis.basic_gem_cutting('minecraft:book', 'minecraft:leather', ['minecraft:paper'], ['minecraft:paper'], ['minecraft:paper'])` Output, base, top ingredients, left ingredients, right ingredients.

## Example

```javascript
// Adapt a crafting recipe for the gem cutting table.
ServerEvents.recipes(event => {
	// Register the output, base ingredient and top, left and right slots.
	// Output, base, top ingredients, left ingredients, right ingredients.
	event.recipes.apotheosis.basic_gem_cutting(
		'minecraft:book',
		'minecraft:leather',
		['minecraft:paper'],
		['minecraft:paper'],
		['minecraft:paper']
	).id('kubejs:cut_book')
})
```

## What it does

Place leather in the base and one paper in each of the top, left and right slots. These inputs matched and assembled a book. Leaving out any paper prevented a match.

## Issues

> The two-, three- and four-argument forms registered, but the matching check rejected the book recipe whenever a slot had no ingredient list entries. Specify the top, left and right ingredients.
