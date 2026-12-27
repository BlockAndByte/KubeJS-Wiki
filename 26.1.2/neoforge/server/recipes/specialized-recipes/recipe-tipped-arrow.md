---
title: Craft tipped arrows
topic_id: core.server.recipe-tipped-arrow
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-tipped-arrow.example
section: Server scripts
related:
  - core.server.recipe-firework-star
  - core.server.recipe-firework-rocket
  - core.server.recipe-shield-decoration
  - core.server.recipe-black-banner-duplicate
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Recreate the vanilla `minecraft:crafting_imbue` recipe under its original ID.

## Syntax

`event.custom(json).merge(fields).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'minecraft:crafting_imbue' }` | JSON definition to register. |
| `fields` | <details class="argument-value"><summary>View object</summary><code>{&#10;  category: 'misc',&#10;  material: 'minecraft:arrow',&#10;  result: {&#10;    count: 8,&#10;    id: 'minecraft:tipped_arrow'&#10;  },&#10;  source: 'minecraft:lingering_potion'&#10;}</code></details> | Fields to add or replace while retaining other fields. |
| `id` | `id` | Sets the recipe identifier. |

`event.custom({ type: … })` selects the vanilla serializer. Supply its fields with `.merge(fields)` and set the recipe ID with `.id(id)`.

`source` selects the lingering potion and `material` selects arrows. `result.count` sets the output quantity.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:tipped_arrow'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the recipe described by the JSON object below.
	event.custom(
		{
			type: 'minecraft:crafting_imbue'
		}
	).merge({
		category: 'misc',
		material: 'minecraft:arrow',
		result: {
			count: 8,
			id: 'minecraft:tipped_arrow'
		},
		source: 'minecraft:lingering_potion'
	}).id(id)
})
```

## What it does

Uses a lingering potion as the source and arrows as the material. Sets the output count to eight.

## Modifiers

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Arrow group and equipment category | `.id(id)` | `.merge({ category: 'equipment' }).group('arrows').id(id)` |

Use the field names in the example when changing this recipe.

{% include modifiers.md type="component" %}

Pass `category` through `.merge()`. This recipe has no KubeJS component named `category`, so `.set('category', …)` raises an error.

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)
