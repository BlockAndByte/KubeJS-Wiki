---
title: Group recipes
topic_id: core.server.group-recipes
kind: guide
folders:
  - server_scripts
examples:
  - core.server.group-recipes.example
section: Server scripts
related:
  - core.server.damage-a-crafting-ingredient
  - core.server.disable-recipe-mirroring
  - core.server.hide-recipe-notifications
  - core.server.keep-a-crafting-ingredient
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use the same `.group(name)` value on related recipes. The vanilla planks recipes use `planks`.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:birch_planks'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add a shapeless recipe using the output and ingredients below.
	// Result, ingredients in any order.
	event.shapeless(
		'4x minecraft:birch_planks',
		[
			'#minecraft:birch_logs'
		]
	).group('planks').id(id)
})
```

### Recipe preview

{% include recipes.html ids="birch_planks" %}

## What it does

Sets the recipe book group to `planks`. Each matching birch log still produces four birch planks. A group name is separate from the recipe ID and category.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="shapeless" %}
