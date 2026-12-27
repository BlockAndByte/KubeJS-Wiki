---
title: Set a recipe ID
topic_id: core.server.set-a-recipe-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.set-a-recipe-id.example
section: Server scripts
related:
  - core.server.set-a-recipe-category
  - core.server.set-a-recipe-field
  - core.server.set-cooking-experience
  - core.server.set-cooking-time
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `.id()` to give a recipe a stable name. The output item and recipe ID can differ. Here the output is stone bricks and the ID identifies the stonecutter recipe.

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

### Recipe preview

{% include recipes.html ids="stone_bricks_from_stone_stonecutting" %}

## What it does

Removes the original stonecutting recipe and registers its replacement under the same ID. Other recipes for stone bricks are unaffected.

## Modifiers

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Two stone bricks | `.id(id)` | `.set('ingredient', 'minecraft:stone').result('2x minecraft:stone_bricks').id(id)` |

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="cutting" %}

## Compatibility

Core KubeJS 26.1.2-8.0.8 rejects `.stage()` by default. Assigning an ID does not restrict who can craft the recipe.
