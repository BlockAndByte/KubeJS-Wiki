---
title: Disable recipe mirroring
topic_id: core.server.disable-recipe-mirroring
kind: guide
folders:
  - server_scripts
examples:
  - core.server.disable-recipe-mirroring.example
section: Server scripts
related:
  - core.server.customize-a-crafting-remainder
  - core.server.damage-a-crafting-ingredient
  - core.server.group-recipes
  - core.server.hide-recipe-notifications
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `.noMirror()` or `.kjsMirror(false)` on an asymmetric shaped recipe. A diamond hoe makes the difference visible. A pickaxe looks the same in either orientation.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:diamond_hoe'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add a shaped recipe using the output, pattern and ingredient mapping below.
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
	).noMirror().equipmentCategory().id(id)
})
```

### Recipe preview

{% include recipes.html ids="fixed_hoe" %}

## What it does

Place the two sticks below the right diamond. Placing them under the left diamond fails. The pattern can still move within the grid.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="shaped" %}

## Issues
{: #issues}

> Both `.noShrink()` and `.kjsShrink(false)` still trimmed a trailing blank column in KubeJS 26.1.2-8.0.8. For example, `['DS ']` loaded two columns wide. Do not rely on outer spaces to enforce a position in the crafting grid.
