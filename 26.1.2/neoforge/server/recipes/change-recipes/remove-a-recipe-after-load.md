---
title: Remove a recipe after loading
topic_id: core.server.remove-a-recipe-after-load
kind: guide
folders:
  - server_scripts
examples:
  - core.server.remove-a-recipe-after-load.example
section: Server scripts
related:
  - core.server.remove-recipe
  - core.server.replace-recipe-input
  - core.server.replace-recipe-output
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.afterRecipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.afterRecipes` fires. |

`event.remove(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:melon_seeds' }` | Limits which entries the call affects. |

Runs after the recipe manager loads its recipes.

`event.remove({ id: 'minecraft:melon_seeds' })` Remove the entries matching this filter.

## Example

```javascript
// Handle ServerEvents.afterRecipes with the callback below.
ServerEvents.afterRecipes(event => {
	// Remove the entries matching this filter.
	event.remove({ id: 'minecraft:melon_seeds' })
})
```

## What it does

Removes the vanilla melon seed recipe after the recipe manager loads. The pumpkin seed recipe remains available.
