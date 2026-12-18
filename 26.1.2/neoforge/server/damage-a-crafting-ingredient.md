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

**Folder** [`kubejs/server_scripts/`](index.md)

Call `.damageIngredient(slotFilter, amount)` on a crafting recipe to spend durability on a matching tool. Use an item with durability as the ingredient.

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

Crafts a dispenser and returns the bow with one point of durability used. The optional second argument sets the damage amount. A fresh bow loses one point when you omit it.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="shaped" %}
