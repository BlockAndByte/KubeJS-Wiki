---
title: Craft a firework star
topic_id: core.server.recipe-firework-star
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-firework-star.example
section: Server scripts
related:
  - core.server.recipe-book-cloning
  - core.server.recipe-decorated-pot
  - core.server.recipe-firework-rocket
  - core.server.recipe-tipped-arrow
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Recreate the vanilla `minecraft:crafting_special_firework_star` recipe under its original ID.

## Syntax

`event.custom(json).merge(fields).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'minecraft:crafting_special_firework_star' }` | JSON definition to register. |
| `fields` | Object shown in the example | Fields to add or replace while retaining other fields. |
| `id` | `id` | Sets the recipe identifier. |

`event.custom({ type: … })` selects the vanilla serializer. Supply its fields with `.merge(fields)` and set the recipe ID with `.id(id)`.

`shapes` maps effects to ingredients. `trail` and `twinkle` select separate effect ingredients.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:firework_star'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the recipe described by the JSON object below.
	event.custom(
		{
			type: 'minecraft:crafting_special_firework_star'
		}
	).merge({
		dye: '#minecraft:dyes',
		fuel: 'minecraft:gunpowder',
		result: {
			id: 'minecraft:firework_star'
		},
		shapes: {
			burst: 'minecraft:feather',
			creeper: '#minecraft:skulls',
			large_ball: 'minecraft:fire_charge',
			star: 'minecraft:gold_nugget'
		},
		trail: 'minecraft:diamond',
		twinkle: 'minecraft:glowstone_dust'
	}).id(id)
})
```

## What it does

Restores the vanilla shape choices, including the gold nugget for a star shape. The trail and twinkle ingredients are separate fields.

## Modifiers

Use the field names in the example when changing this recipe.

{% include modifiers.md type="special" %}

Minecraft keeps this recipe in `misc` with an empty group. Calling `.category()` or `.group()` did not change those values.

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)
