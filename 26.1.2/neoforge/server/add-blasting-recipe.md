---
title: Add a blasting recipe
topic_id: core.server.add-blasting-recipe
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-blasting-recipe.example
section: Server scripts
related:
  - core.server.add-campfire-recipe
  - core.server.add-smelting-recipe
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `event.blasting` with the vanilla raw iron recipe. The script removes the existing entry and registers it again under the same vanilla recipe ID.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:iron_ingot_from_blasting_raw_iron'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the blast furnace recipe configured below.
	// Output, input.
	event.blasting(
		'minecraft:iron_ingot',
		'minecraft:raw_iron'
	).xp(0.7).cookingTime(100).id(id)
})
```

## Recipe preview

{% include recipes.html ids="iron_ingot_from_blasting_raw_iron" %}

## What it does

Processes raw iron in a blast furnace for 100 ticks and produces one iron ingot.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="cooking" %}
