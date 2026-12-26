---
title: Craft firework rockets
topic_id: core.server.recipe-firework-rocket
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-firework-rocket.example
section: Server scripts
related:
  - core.server.recipe-decorated-pot
  - core.server.recipe-firework-star
  - core.server.recipe-tipped-arrow
  - core.server.recipe-shield-decoration
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Recreate the vanilla `minecraft:crafting_special_firework_rocket` recipe under its original ID.

## Syntax

`event.custom(json).merge(fields).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'minecraft:crafting_special_firework_rocket' }` | JSON definition to register. |
| `fields` | <details class="argument-value"><summary>View object</summary><code>{&#10;  fuel: 'minecraft:gunpowder',&#10;  result: {&#10;    count: 3,&#10;    id: 'minecraft:firework_rocket'&#10;  },&#10;  shell: 'minecraft:paper',&#10;  star: 'minecraft:firework_star'&#10;}</code></details> | Fields to add or replace while retaining other fields. |
| `id` | `id` | Sets the recipe identifier. |

`event.custom({ type: … })` selects the vanilla serializer. Supply its fields with `.merge(fields)` and set the recipe ID with `.id(id)`.

`shell` selects paper, `fuel` selects gunpowder and `star` identifies the firework star. `result.count` sets the batch size.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:firework_rocket'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the recipe described by the JSON object below.
	event.custom(
		{
			type: 'minecraft:crafting_special_firework_rocket'
		}
	).merge({
		fuel: 'minecraft:gunpowder',
		result: {
			count: 3,
			id: 'minecraft:firework_rocket'
		},
		shell: 'minecraft:paper',
		star: 'minecraft:firework_star'
	}).id(id)
})
```

## What it does

Sets the output to three rockets and uses the vanilla shell, fuel and star ingredients.

## Modifiers

Use the field names in the example when changing this recipe.

{% include modifiers.md type="special" %}

Minecraft keeps this recipe in `misc` with an empty group. Calling `.category()` or `.group()` did not change those values.

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)
