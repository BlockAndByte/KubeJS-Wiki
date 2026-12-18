---
title: Add a campfire cooking recipe
topic_id: core.server.add-campfire-recipe
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-campfire-recipe.example
section: Server scripts
related:
  - core.server.add-blasting-recipe
  - core.server.add-smelting-recipe
  - core.server.add-custom-recipe
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `event.campfireCooking` with the vanilla potato recipe. The script removes the existing entry and registers it again under the same vanilla recipe ID.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:baked_potato_from_campfire_cooking'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the campfire cooking recipe configured below.
	// Output, input.
	event.campfireCooking(
		'minecraft:baked_potato',
		'minecraft:potato'
	).xp(0.35).cookingTime(600).id(id)
})
```

## Recipe preview

{% include recipes.html ids="baked_potato_from_campfire_cooking" %}

## What it does

Cooks one potato into one baked potato on a campfire in 600 ticks.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="cooking" %}
