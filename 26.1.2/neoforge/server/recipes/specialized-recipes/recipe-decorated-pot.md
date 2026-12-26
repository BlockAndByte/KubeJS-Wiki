---
title: Craft a decorated pot
topic_id: core.server.recipe-decorated-pot
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-decorated-pot.example
section: Server scripts
related:
  - core.server.recipe-firework-star-fade
  - core.server.recipe-book-cloning
  - core.server.recipe-firework-star
  - core.server.recipe-firework-rocket
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Recreate the vanilla `minecraft:crafting_decorated_pot` recipe under its original ID.

## Syntax

`event.custom(json).merge(fields).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'minecraft:crafting_decorated_pot' }` | JSON definition to register. |
| `fields` | <details class="argument-value"><summary>View object</summary><code>{&#10;  back: '#minecraft:decorated_pot_ingredients',&#10;  front: '#minecraft:decorated_pot_ingredients',&#10;  left: '#minecraft:decorated_pot_ingredients',&#10;  result: {&#10;    id: 'minecraft:decorated_pot'&#10;  },&#10;  right: '#minecraft:decorated_pot_ingredients'&#10;}</code></details> | Fields to add or replace while retaining other fields. |
| `id` | `id` | Sets the recipe identifier. |

`event.custom({ type: … })` selects the vanilla serializer. Supply its fields with `.merge(fields)` and set the recipe ID with `.id(id)`.

`back`, `front`, `left` and `right` each select an ingredient for one side of the pot.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:decorated_pot'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the recipe described by the JSON object below.
	event.custom(
		{
			type: 'minecraft:crafting_decorated_pot'
		}
	).merge({
		back: '#minecraft:decorated_pot_ingredients',
		front: '#minecraft:decorated_pot_ingredients',
		left: '#minecraft:decorated_pot_ingredients',
		result: {
			id: 'minecraft:decorated_pot'
		},
		right: '#minecraft:decorated_pot_ingredients'
	}).id(id)
})
```

## What it does

Accepts items from the decorated pot ingredients tag on all four sides. Each side has a separate field.

## Modifiers

Use the field names in the example when changing this recipe.

{% include modifiers.md type="special" %}

Minecraft keeps this recipe in `misc` with an empty group. Calling `.category()` or `.group()` did not change those values.

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)
