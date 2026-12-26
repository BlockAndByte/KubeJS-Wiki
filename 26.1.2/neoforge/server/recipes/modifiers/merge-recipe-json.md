---
title: Merge recipe JSON
topic_id: core.server.merge-recipe-json
kind: guide
folders:
  - server_scripts
examples:
  - core.server.merge-recipe-json.example
section: Server scripts
related:
  - core.server.hide-recipe-notifications
  - core.server.keep-a-crafting-ingredient
  - core.server.modify-a-crafting-result
  - core.server.recipe-modifier-guide
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `recipe.merge(fields)` to replace top-level fields in the recipe JSON. The keys must match the recipe serializer. This example targets the furnace recipe by its exact ID.

## Syntax

`recipe.merge(fields)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `fields` | `{ cookingtime: 80, experience: 0.5 }` | Fields to add or replace while retaining other fields. |

`event.custom(recipe).merge(fields).group(group).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `recipe` | `{ type: 'minecraft:crafting_transmute' }` | Recipe definition to register, including its serializer type. |
| `fields` | `{ category: 'equipment', input: '#minecraft:bundles', material: 'minecraft:black_dye', result: { id: 'minecraft:black_bundle' } }` | Fields to add or replace while retaining other fields. |
| `group` | `'bundle_dye'` | Recipe book group for related recipes. |
| `id` | `id` | Sets the recipe identifier. |

`event.forEachRecipe(filter, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:dried_kelp_from_smelting' }` | Selects the recipes this call applies to. |
| `callback` | `recipe => { … }` | Runs once for each matching recipe. |

`.merge(fields)` applies several fields together. Use the names expected by the selected serializer.

`recipe` — The recipe definition, including its type.

## Examples

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// For each recipe using the values below.
	// Filter, recipe callback.
	event.forEachRecipe({ id: 'minecraft:dried_kelp_from_smelting' }, recipe => {
		recipe.merge({ cookingtime: 80, experience: 0.5 })
	})
})
```

## Recipe preview

{% include recipes.html ids="merge-recipe-json" %}

## What it does

The vanilla furnace recipe still turns kelp into one dried kelp. Cooking takes 80 ticks and awards 0.5 experience.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

These methods apply to the furnace recipe in this example. Use them on the recipe inside the callback.

{% include modifiers.md type="cooking" %}

## Specialized crafting recipes
{: #specialized}

Supply the fields for the selected serializer in `.merge()`. This example restores the vanilla black bundle recipe, including its Equipment category and bundle dye group.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:black_bundle'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the recipe described by the JSON object below.
	event.custom(
		{
			type: 'minecraft:crafting_transmute'
		}
	).merge({
		category: 'equipment',
		input: '#minecraft:bundles',
		material: 'minecraft:black_dye',
		result: {
			id: 'minecraft:black_bundle'
		}
	}).group('bundle_dye').id(id)
})
```
