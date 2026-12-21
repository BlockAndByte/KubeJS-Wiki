---
title: "List available recipe types"
topic_id: core.server.all-recipe-types
kind: guide
folders:
  - server_scripts
examples:
  - core.server.all-recipe-types.example1
---

Save this in `kubejs/server_scripts/all-recipe-types.js`. Restart Minecraft and open a world.

## Syntax

`event.printAllTypes()`

Call this without arguments inside `ServerEvents.recipes`.

## Example

```javascript
// Inspect the recipe types available to this server.
ServerEvents.recipes(event => {
	// Include types that have no loaded recipe.
	event.printAllTypes()
})
```

## What it does

Find `All recipe types [available]` in the server log. The shaped crafting line included `minecraft:crafting_shaped` and `kubejs:shaped`. Compare [types in use](list-recipe-types.html).
