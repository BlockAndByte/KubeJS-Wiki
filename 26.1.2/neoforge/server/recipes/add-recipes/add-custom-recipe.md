---
title: Add a recipe from JSON
topic_id: core.server.add-custom-recipe
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-custom-recipe.example
section: Server scripts
related:
  - core.server.add-campfire-recipe
  - core.server.add-smelting-recipe
  - core.recipes.add-shaped
  - core.recipes.add-shapeless
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Pass the vanilla green dye recipe JSON to `event.custom`. The script removes the existing entry and registers it again under the same vanilla recipe ID.

## Syntax

`event.custom(recipe).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `recipe` | <details class="argument-value"><summary>View object</summary><code>{&#10;  type: 'minecraft:smelting',&#10;  category: 'misc',&#10;  cookingtime: 200,&#10;  experience: 1.0,&#10;  ingredient: 'minecraft:cactus',&#10;  result: {&#10;    id: 'minecraft:green_dye'&#10;  }&#10;}</code></details> | Recipe definition to register, including its serializer type. |
| `id` | `id` | Sets the recipe identifier. |

`recipe` — The recipe definition, including its type.

`.id(id)` — Sets the recipe ID.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:green_dye'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the recipe described by the JSON object below.
	event.custom(
		{
			type: 'minecraft:smelting',
			category: 'misc',
			cookingtime: 200,
			experience: 1.0,
			ingredient: 'minecraft:cactus',
			result: {
				id: 'minecraft:green_dye'
			}
		}
	).id(id)
})
```

## Recipe preview

{% include recipes.html ids="green_dye" %}

## What it does

Smelts one cactus into one green dye in 200 ticks for 1 experience.

## Modifiers

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| 80 ticks and 0.5 XP | `.id(id)` | `.group('garden').category('misc').experience(0.5).time(80).id(id)` |

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)

The JSON type selects the modifiers. These apply to the `minecraft:smelting` example above.

{% include modifiers.md type="cooking" %}
