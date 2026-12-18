---
title: Add a shapeless recipe
topic_id: core.recipes.add-shapeless
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-shapeless.example
section: Server scripts
related:
  - core.server.add-custom-recipe
  - core.recipes.add-shaped
  - core.server.add-smithing-recipe
  - core.server.add-a-smithing-trim
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `event.shapeless` to recreate two vanilla recipes. Birch planks use one ingredient slot. Mushroom stew uses three separate slots, which can be arranged in any order. Each script preserves the original recipe ID.

## Birch planks

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:birch_planks'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add a shapeless recipe using the output and ingredients below.
	// Result, ingredients in any order.
	event.shapeless('4x minecraft:birch_planks', ['#minecraft:birch_logs']).group('planks').id(id)
})
```

### Recipe preview

{% include recipes.html ids="birch_planks" %}

### What it does

Crafts four birch planks from any item in the birch logs tag.

## Mushroom stew

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:mushroom_stew'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add a shapeless recipe using the output and ingredients below.
	// Result, ingredients in any order.
	event.shapeless(
		'minecraft:mushroom_stew',
		[
			'minecraft:brown_mushroom',
			'minecraft:red_mushroom',
			'minecraft:bowl'
		]
	).id(id)
})
```

### Recipe preview

{% include recipes.html ids="mushroom_stew" %}

### What it does

Crafts one mushroom stew from one brown mushroom, one red mushroom, and one bowl.

You can specify a repeated ingredient with a count, such as `'2x minecraft:red_dye'`. The recipe requires two occupied slots for that dye. A stack of two dye in a single slot does not satisfy both slots.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="shapeless" %}
