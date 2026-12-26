---
title: Extend a map
topic_id: core.server.recipe-map-extending
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-map-extending.example
section: Server scripts
related:
  - core.server.recipe-black-bundle
  - core.server.recipe-leather-boots-dyed
  - core.server.recipe-repair-item
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Recreate the vanilla `minecraft:crafting_special_mapextending` recipe under its original ID.

## Syntax

`event.custom(json).merge(fields).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'minecraft:crafting_special_mapextending' }` | JSON definition to register. |
| `fields` | `{ map: 'minecraft:filled_map', material: 'minecraft:paper', result: { id: 'minecraft:filled_map' } }` | Fields to add or replace while retaining other fields. |
| `id` | `id` | Sets the recipe identifier. |

`event.custom({ type: … })` selects the vanilla serializer. Supply its fields with `.merge(fields)` and set the recipe ID with `.id(id)`.

`map` selects the filled map and `material` selects the paper used to extend it.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:map_extending'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the recipe described by the JSON object below.
	event.custom(
		{
			type: 'minecraft:crafting_special_mapextending'
		}
	).merge({
		map: 'minecraft:filled_map',
		material: 'minecraft:paper',
		result: {
			id: 'minecraft:filled_map'
		}
	}).id(id)
})
```

## What it does

Uses paper as the material and a filled map as the input. The result is still a filled map.

## Modifiers

Use the field names in the example when changing this recipe.

{% include modifiers.md type="special" %}

Minecraft keeps this recipe in `misc` with an empty group. Calling `.category()` or `.group()` did not change those values.

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)
