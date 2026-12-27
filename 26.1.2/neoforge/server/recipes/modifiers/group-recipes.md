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

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use the same `.group(name)` value on related recipes. The vanilla planks recipes use `planks`.

## Syntax

`event.shapeless(output, ingredients).group(group).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'4x minecraft:birch_planks'` | The item or stack produced by the recipe. |
| `ingredients` | `[ '#minecraft:birch_logs' ]` | Required ingredients, in any order. Ingredient actions determine what remains after crafting. |
| `group` | `'planks'` | Recipe book group for related recipes. |
| `id` | `id` | Sets the recipe identifier. |

`.group('planks')` — Sets the recipe book group.

## Example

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

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Six birch planks | `.id(id)` | `.buildingCategory().result('6x minecraft:birch_planks').id(id)` |

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="shapeless" %}
