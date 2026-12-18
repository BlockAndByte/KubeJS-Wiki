---
title: Hide recipe notifications
topic_id: core.server.hide-recipe-notifications
kind: guide
folders:
  - server_scripts
examples:
  - core.server.hide-recipe-notifications.example
section: Server scripts
related:
  - core.server.disable-recipe-mirroring
  - core.server.group-recipes
  - core.server.keep-a-crafting-ingredient
  - core.server.merge-recipe-json
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Append `.noNotification()` or `.showNotification(false)` to a shaped recipe.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:diamond_hoe'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add a shaped recipe using the output, pattern and ingredient mapping below.
	// Result, crafting grid rows, ingredient for each letter.
	event.shaped(
		'minecraft:diamond_hoe',
		[
			'DD', // Diamond tool materials | Diamond tool materials
			' S', // Empty | Stick
			' S' // Empty | Stick
		],
		{
			D: '#minecraft:diamond_tool_materials',
			S: 'minecraft:stick'
		}
	).equipmentCategory().noNotification().id(id)
})
```

### Recipe preview

{% include recipes.html ids="fixed_hoe" %}

## What it does

Turns off the recipe unlock notification flag. The diamond hoe still crafts with two diamonds and two sticks.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="shaped" %}
