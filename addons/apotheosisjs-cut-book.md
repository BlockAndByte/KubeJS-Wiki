---
layout: wiki
title: "Fill all three gem cutting slots"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Adapt the vanilla book recipe for a custom gem cutting recipe.

```javascript
// Adapt a crafting recipe for the gem cutting table.
ServerEvents.recipes(event => {
	// Register the output, base ingredient and top, left and right slots.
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
