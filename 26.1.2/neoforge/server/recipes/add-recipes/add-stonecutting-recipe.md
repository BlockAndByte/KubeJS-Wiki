---
title: Add a stonecutting recipe
topic_id: core.server.add-stonecutting-recipe
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-stonecutting-recipe.example
section: Server scripts
related:
  - core.server.add-a-smithing-trim
  - core.server.add-smoking-recipe
  - core.server.use-an-item-tag-in-a-recipe
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `event.stonecutting` with the vanilla stone bricks recipe. The script removes the existing entry and registers it again under the same vanilla recipe ID.

## Syntax

`event.stonecutting(output, input).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:stone_bricks'` | The item or stack produced by the recipe. |
| `input` | `'minecraft:stone'` | The ingredient to process. |
| `id` | `id` | Sets the recipe identifier. |

`.id(id)` — Sets the recipe ID.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:stone_bricks_from_stone_stonecutting'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the stonecutter recipe configured below.
	// Output, input.
	event.stonecutting(
		'minecraft:stone_bricks',
		'minecraft:stone'
	).id(id)
})
```

## Recipe preview

{% include recipes.html ids="stone_bricks_from_stone_stonecutting" %}

## What it does

Cuts one block of stone into one block of stone bricks.

## Modifiers

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Two stone bricks | `.id(id)` | `.ingredient('minecraft:stone').result('2x minecraft:stone_bricks').id(id)` |

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="cutting" %}

## Issues
{: #issues}

> Calling `.group()` on a stonecutting recipe left its group empty after loading. The recipe still cut stone into stone bricks.
