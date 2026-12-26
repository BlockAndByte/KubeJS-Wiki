---
title: Add a fade color to a firework star
topic_id: core.server.recipe-firework-star-fade
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-firework-star-fade.example
section: Server scripts
related:
  - core.server.recipe-book-cloning
  - core.server.recipe-decorated-pot
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Recreate the vanilla `minecraft:crafting_special_firework_star_fade` recipe under its original ID.

## Syntax

`event.custom(json).merge(fields).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'minecraft:crafting_special_firework_star_fade' }` | JSON definition to register. |
| `fields` | `{ dye: '#minecraft:dyes', result: { id: 'minecraft:firework_star' }, target: 'minecraft:firework_star' }` | Fields to add or replace while retaining other fields. |
| `id` | `id` | Sets the recipe identifier. |

`event.custom({ type: … })` selects the vanilla serializer. Supply its fields with `.merge(fields)` and set the recipe ID with `.id(id)`.

`target` selects an existing star and `dye` selects its fade color.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:firework_star_fade'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the recipe described by the JSON object below.
	event.custom(
		{
			type: 'minecraft:crafting_special_firework_star_fade'
		}
	).merge({
		dye: '#minecraft:dyes',
		result: {
			id: 'minecraft:firework_star'
		},
		target: 'minecraft:firework_star'
	}).id(id)
})
```

## What it does

Applies a dye to an existing firework star. The result remains a firework star.

## Modifiers

Use the field names in the example when changing this recipe.

{% include modifiers.md type="special" %}

Minecraft keeps this recipe in `misc` with an empty group. Calling `.category()` or `.group()` did not change those values.

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)
