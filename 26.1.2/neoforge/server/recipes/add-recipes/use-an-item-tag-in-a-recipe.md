---
title: Use an item tag in a recipe
topic_id: core.server.use-an-item-tag-in-a-recipe
kind: guide
folders:
  - server_scripts
examples:
  - core.server.use-an-item-tag-in-a-recipe.example
section: Server scripts
related:
  - core.server.add-smoking-recipe
  - core.server.add-stonecutting-recipe
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Prefix a vanilla ingredient tag with `#`. The script removes the existing entry and registers it again under the same vanilla recipe ID.

## Syntax

`event.shapeless(output, ingredients).group(group).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'4x minecraft:oak_planks'` | The item or stack produced by the recipe. |
| `ingredients` | `[ '#minecraft:oak_logs' ]` | Required ingredients, in any order. Ingredient actions determine what remains after crafting. |
| `group` | `'planks'` | Recipe book group for related recipes. |
| `id` | `id` | Sets the recipe identifier. |

`.group('planks')` — Sets the recipe book group.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:oak_planks'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add a shapeless recipe using the output and ingredients below.
	// Result, ingredients in any order.
	event.shapeless(
		'4x minecraft:oak_planks',
		[
			'#minecraft:oak_logs'
		]
	).group('planks').id(id)
})
```

## Recipe preview

{% include recipes.html ids="oak_planks" %}

## What it does

Crafts four oak planks from any item in the oak logs tag.

## Modifiers

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Plank count and category | `.id(id)` | `.category('building').result('5x minecraft:oak_planks').id(id)` |
| Plank count and category | `.id(id)` | `.buildingCategory().result('6x minecraft:oak_planks').id(id)` |

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="shapeless" %}
