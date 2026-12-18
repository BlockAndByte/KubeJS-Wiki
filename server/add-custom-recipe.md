---
layout: wiki
title: "Add a recipe from JSON"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Pass the vanilla green dye recipe JSON to `event.custom`. The script removes the existing entry and registers it again under the same vanilla recipe ID.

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

[Compare modifiers by recipe type](recipe-modifier-guide.md)

The JSON type selects the modifiers. These apply to the `minecraft:smelting` example above.

{% include modifiers.md type="cooking" %}
