---
title: Damage a crafting ingredient
topic_id: core.server.damage-a-crafting-ingredient
kind: guide
folders:
  - server_scripts
examples:
  - core.server.damage-a-crafting-ingredient.example
section: Server scripts
related:
  - core.server.consume-a-crafting-ingredient
  - core.server.customize-a-crafting-remainder
  - core.server.disable-recipe-mirroring
  - core.server.group-recipes
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Call `.damageIngredient(slotFilter, amount)` on a crafting recipe to spend durability on a matching tool. Use an item with durability as the ingredient.

## Syntax

`event.shaped(output, pattern, key).redstoneCategory().damageIngredient(ingredient).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:dispenser'` | The item or stack produced by the recipe. |
| `pattern` | `['CCC', 'CBC', 'CRC']` | Rows from top to bottom. Each space leaves a slot empty. |
| `key` | `{ C: 'minecraft:cobblestone', B: 'minecraft:bow', R: 'minecraft:redstone' }` | Maps each letter in the pattern to an ingredient. |
| `ingredient` | `'minecraft:bow'` | Ingredient that loses durability during crafting. |
| `id` | `id` | Sets the recipe identifier. |

`.damageIngredient(ingredient)` returns the selected tool with durability used.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:dispenser'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add a shaped recipe using the output, pattern and ingredient mapping below.
	// Result, crafting grid rows, ingredient for each letter.
	event.shaped(
		'minecraft:dispenser',
		[
			'CCC', // Cobblestone | Cobblestone | Cobblestone
			'CBC', // Cobblestone | Bow | Cobblestone
			'CRC' // Cobblestone | Redstone | Cobblestone
		],
		{
			C: 'minecraft:cobblestone',
			B: 'minecraft:bow',
			R: 'minecraft:redstone'
		}
	).redstoneCategory().damageIngredient('minecraft:bow').id(id)
})
```

## What it does

Crafts a dispenser and returns the bow with one point of durability used. The optional second argument sets the damage amount. A fresh bow loses one point when you omit it. Replace `.damageIngredient('minecraft:bow')` with `.damageIngredient('minecraft:bow', 3)` to use three points instead. The inventory held the dispenser and the original bow with damage 3.

## Modifiers

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Dispenser group and notifications | `.id(id)` | `.group('machines').kjsMirror(false).kjsShrink(false).noNotification().id(id)` |
| Dispenser group and notifications | `.id(id)` | `.group('machines').showNotification(false).id(id)` |

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="shaped" %}
