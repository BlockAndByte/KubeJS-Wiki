---
title: Add a shaped recipe
topic_id: core.recipes.add-shaped
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-shaped.example
section: Server scripts
summary: Recreate the vanilla diamond pickaxe and chestplate using a shaped crafting recipe.
related:
  - core.server.recipe-modifier-guide
  - core.server.return-an-item-from-crafting
  - core.server.damage-a-crafting-ingredient
  - core.server.disable-recipe-mirroring
  - core.server.replace-recipe-input
  - core.server.replace-recipe-output
  - core.server.remove-recipe
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

This example **replaces the two vanilla recipes**. It removes the diamond pickaxe and chestplate recipes first so the new definitions can reuse their IDs. Use each row of the pattern as one row of the crafting grid.

## Syntax

`event.shaped(output, pattern, key).id(pickaxe)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:diamond_pickaxe'` | The item or stack produced by the recipe. |
| `pattern` | `['XXX', ' S ', ' S ']` | Rows from top to bottom. Each space leaves a slot empty. |
| `key` | `{ X: '#minecraft:diamond_tool_materials', S: 'minecraft:stick' }` | Maps each letter in the pattern to an ingredient. |
| `pickaxe` | `pickaxe` | Recipe ID assigned to the pickaxe recipe. |

`event.shaped(output, pattern, key).id(chestplate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:diamond_chestplate'` | The item or stack produced by the recipe. |
| `pattern` | `['D D', 'DDD', 'DDD']` | Rows from top to bottom. Each space leaves a slot empty. |
| `key` | `{ D: 'minecraft:diamond' }` | Maps each letter in the pattern to an ingredient. |
| `chestplate` | `chestplate` | Recipe ID assigned to the chestplate recipe. |

Each call reuses the vanilla ID stored in `pickaxe` or `chestplate`.

## Example

```javascript
// Run these recipe changes when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Use the same ID when removing and recreating the pickaxe recipe.
	const pickaxe = 'minecraft:diamond_pickaxe'
	// Remove the existing pickaxe recipe before reusing its ID.
	event.remove({ id: pickaxe })
	// Add the diamond pickaxe recipe with the pattern and ingredients below.
	// Result, crafting grid rows, ingredient for each letter.
	event.shaped(
		'minecraft:diamond_pickaxe',
		[
			'XXX', // Diamond | Diamond | Diamond
			' S ', // Empty   | Stick   | Empty
			' S '  // Empty   | Stick   | Empty
		],
		{
			X: '#minecraft:diamond_tool_materials',
			S: 'minecraft:stick'
		}
	).id(pickaxe)

	// Use the same ID when removing and recreating the chestplate recipe.
	const chestplate = 'minecraft:diamond_chestplate'
	// Remove the existing chestplate recipe before reusing its ID.
	event.remove({ id: chestplate })
	// Add the diamond chestplate recipe with the pattern and ingredients below.
	// Result, crafting grid rows, ingredient for each letter.
	event.shaped(
		'minecraft:diamond_chestplate',
		[
			'D D', // Diamond | Empty   | Diamond
			'DDD', // Diamond | Diamond | Diamond
			'DDD'  // Diamond | Diamond | Diamond
		],
		{
			D: 'minecraft:diamond'
		}
	).id(chestplate)
})
```

## Recipe preview

{% include recipes.html ids="diamond_pickaxe diamond_chestplate" %}

### Example with optional settings

Change the first recipe ending from `.id(pickaxe)` to `.group('garden').noMirror().equipmentCategory().id(pickaxe)`. The group name is `garden`. Recipes can share a group while keeping distinct IDs. The grid must match the given orientation. The pickaxe uses the equipment category.

## What it does

Crafts one diamond pickaxe from three diamonds and two sticks, or one diamond chestplate from eight diamonds. The chestplate pattern leaves the top-center slot empty.

## Modifiers

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Pickaxe settings | `.id(pickaxe)` | `.group('garden').buildingCategory().showNotification(false).consumeIngredient('minecraft:stick').id(pickaxe)` |
| Pickaxe settings | `.id(pickaxe)` | `.pattern(['DDD', ' S ', ' S ']).key({ D: 'minecraft:diamond', S: 'minecraft:stick' }).result('minecraft:diamond_pickaxe').noShrink().noMirror().noNotification().id(pickaxe)` |
| Pickaxe settings | `.id(pickaxe)` | `.group('tools').kjsMirror(false).kjsShrink(false).showNotification(false).equipmentCategory().keepIngredient('minecraft:stick').id(pickaxe)` |

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="shaped" %}

## Issues
{: #issues}

> Both `.noShrink()` and `.kjsShrink(false)` still trimmed a trailing blank column in KubeJS 26.1.2-8.0.8. For example, `['DS ']` loaded two columns wide. Do not rely on outer spaces to enforce a position in the crafting grid.
