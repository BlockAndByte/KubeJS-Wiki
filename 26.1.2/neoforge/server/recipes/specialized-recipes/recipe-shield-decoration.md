---
title: Decorate a shield
topic_id: core.server.recipe-shield-decoration
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shield-decoration.example
section: Server scripts
related:
  - core.server.recipe-firework-rocket
  - core.server.recipe-tipped-arrow
  - core.server.recipe-black-banner-duplicate
  - core.server.recipe-black-bundle
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Recreate the vanilla `minecraft:crafting_special_shielddecoration` recipe under its original ID.

## Syntax

`event.custom(json).merge(fields).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'minecraft:crafting_special_shielddecoration' }` | JSON definition to register. |
| `fields` | `{ banner: '#minecraft:banners', result: { id: 'minecraft:shield' }, target: 'minecraft:shield' }` | Fields to add or replace while retaining other fields. |
| `id` | `id` | Sets the recipe identifier. |

`event.custom({ type: … })` selects the vanilla serializer. Supply its fields with `.merge(fields)` and set the recipe ID with `.id(id)`.

`target` selects the shield and `banner` supplies its decoration.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:shield_decoration'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the recipe described by the JSON object below.
	event.custom(
		{
			type: 'minecraft:crafting_special_shielddecoration'
		}
	).merge({
		banner: '#minecraft:banners',
		result: {
			id: 'minecraft:shield'
		},
		target: 'minecraft:shield'
	}).id(id)
})
```

## What it does

Accepts banners from the vanilla banners tag and uses a shield as the base item.

## Modifiers

Use the field names in the example when changing this recipe.

{% include modifiers.md type="special" %}

Minecraft keeps this recipe in `misc` with an empty group. Calling `.category()` or `.group()` did not change those values.

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)
