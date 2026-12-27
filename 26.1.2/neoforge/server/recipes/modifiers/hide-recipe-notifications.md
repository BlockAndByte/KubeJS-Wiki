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

**Folder** [`kubejs/server_scripts/`](../../index.md)

Append `.noNotification()` or `.showNotification(false)` to a shaped recipe.

## Syntax

`event.shaped(output, pattern, key).equipmentCategory().noNotification().id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:diamond_hoe'` | The item or stack produced by the recipe. |
| `pattern` | `['DD', ' S', ' S']` | Rows from top to bottom. Each space leaves a slot empty. |
| `key` | `{ D: '#minecraft:diamond_tool_materials', S: 'minecraft:stick' }` | Maps each letter in the pattern to an ingredient. |
| `id` | `id` | Sets the recipe identifier. |

`.noNotification()` disables the unlock notification for this recipe.

## Example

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

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Tool group and pattern settings | `.id(id)` | `.group('tools').noMirror().noShrink().id(id)` |

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="shaped" %}
