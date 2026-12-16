---
layout: wiki
title: "Craft tipped arrows"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Recreate the vanilla `minecraft:crafting_imbue` recipe under its original ID.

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

Use the field names in the example when changing this recipe.

{% include modifiers.md type="component" %}

Pass `category` through `.merge()`. This recipe has no KubeJS component named `category`, so `.set('category', …)` raises an error.

[Compare modifiers by recipe type](recipe-modifier-guide.md)
