---
title: Set cooking experience
topic_id: core.server.set-cooking-experience
kind: guide
folders:
  - server_scripts
examples:
  - core.server.set-cooking-experience.example
section: Server scripts
related:
  - core.server.set-a-recipe-field
  - core.server.set-a-recipe-id
  - core.server.set-cooking-time
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `.xp(0.7)` to set the vanilla raw iron furnace recipe’s experience value. The script removes the existing entry and registers it again under the same vanilla recipe ID.

`.experience(0.7)` and `.xp(0.7)` set the same field.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:iron_ingot_from_smelting_raw_iron'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the furnace smelting recipe configured below.
	// Output, input.
	event.smelting(
		'minecraft:iron_ingot',
		'minecraft:raw_iron'
	).xp(0.7).cookingTime(200).id(id)
})
```

## Recipe preview

{% include recipes.html ids="iron_ingot_from_smelting_raw_iron" %}

## What it does

Smelts raw iron into an iron ingot and sets its experience value to 0.7.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="cooking" %}
