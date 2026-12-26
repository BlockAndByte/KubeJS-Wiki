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

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `.noMirror()` or `.kjsMirror(false)` on an asymmetric shaped recipe. A diamond hoe makes the difference visible. A pickaxe looks the same in either orientation.

## Syntax

`event.shaped(output, pattern, key).noMirror().equipmentCategory().id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:diamond_hoe'` | The item or stack produced by the recipe. |
| `pattern` | Array shown in the example | Rows from top to bottom. Each space leaves a slot empty. |
| `key` | `{ D: '#minecraft:diamond_tool_materials', S: 'minecraft:stick' }` | Maps each letter in the pattern to an ingredient. |
| `id` | `id` | Sets the recipe identifier. |

`.noMirror()` requires the given orientation. The pattern can still move within the grid.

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
	).noMirror().equipmentCategory().id(id)
})
```

### Recipe preview

{% include recipes.html ids="fixed_hoe" %}

## What it does

Place the two sticks below the right diamond. Placing them under the left diamond fails. The pattern can still move within the grid.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="shaped" %}

## Pattern spacing
{: #issues}

Disabling mirroring controls which way the pattern faces. For the separate limitation on blank columns, see [the shaped recipe spacing issue](../add-recipes/add-shaped-recipe.md#issues).
