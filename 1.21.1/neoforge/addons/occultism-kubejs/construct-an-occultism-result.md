---
title: "Construct an Occultism result"
topic_id: addon.occultism-kubejs.construct-an-occultism-result
kind: guide
addon_id: occultism-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.occultism-kubejs.construct-an-occultism-result.example1
---

Requires [Occultism KubeJS 1.21.1-neoforge-1.11.0](overview.md).

Save this in `kubejs/server_scripts/occultism-kubejs_construct-an-occultism-result.js`. Restart Minecraft.

## Syntax

`RecipeResult.ofString(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:diamond'` | Identifies the entry. |

`RecipeResult.ofString(id)` accepts an item ID. `RecipeResult.of(stack, count)` also sets a count.

## Example

```javascript
// Inspect an Occultism result without registering a recipe.
ServerEvents.loaded(event => {
	// Resolve the diamond item by its ID.
	const result = RecipeResult.ofString('minecraft:diamond')
	console.info('Result item: ' + result.stack.id)
})
```

## What it does

The single result resolved to a diamond. Giving the stack form a count of 3 produced a three-diamond stack.
