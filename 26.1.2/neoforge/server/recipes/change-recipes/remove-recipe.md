---
title: Remove a recipe
topic_id: core.server.remove-recipe
kind: guide
folders:
  - server_scripts
examples:
  - core.server.remove-recipe.example
section: Server scripts
related:
  - core.server.remove-a-recipe-after-load
  - core.server.replace-recipe-input
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Remove one recipe by ID with `event.remove({ id: ... })`. This example removes the wooden shovel recipe.

## Syntax

`event.remove(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:wooden_shovel' }` | Limits which entries the call affects. |

`filter` — Selects the recipes this call applies to.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Remove the entries matching this filter.
	event.remove({ id: 'minecraft:wooden_shovel' })
})
```

## What it does

Removes the vanilla wooden shovel recipe by ID. The wooden pickaxe recipe is still available.
