---
title: "Remove a recipe after loading"
topic_id: core.server.remove-after-loading
kind: guide
folders:
  - server_scripts
examples:
  - core.server.remove-after-loading.example1
---

Save this in `kubejs/server_scripts/remove-after-loading.js`. Restart Minecraft and open a world.

## Syntax

`event.remove(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:diamond_hoe' }` | Limits which entries the call affects. |

The `id` field selects the recipe by its exact recipe ID. The return value is the number of recipes removed.

## Example

```javascript
// Check the recipes after loading finishes.
ServerEvents.afterRecipes(event => {
	// Remove only the vanilla diamond hoe recipe by its recipe ID.
	event.remove({ id: 'minecraft:diamond_hoe' })
})
```

## What it does

The vanilla diamond hoe recipe is gone after loading. The diamond pickaxe recipe remains available. Calling `remove` again for the same recipe returned `0` because the first call already removed it.
