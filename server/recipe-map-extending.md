---
layout: wiki
title: "Extend a map"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Recreate the vanilla `minecraft:crafting_special_mapextending` recipe under its original ID.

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

[Compare modifiers by recipe type](recipe-modifier-guide.md)
