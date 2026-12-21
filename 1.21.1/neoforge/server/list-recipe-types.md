---
title: "List recipe types in use"
topic_id: core.server.list-recipe-types
kind: guide
folders:
  - server_scripts
examples:
  - core.server.list-recipe-types.example1
---

Save this in `kubejs/server_scripts/list-recipe-types.js`. Restart Minecraft and open a world.

## Syntax

`event.printTypes()`

Call this without arguments inside `ServerEvents.recipes`.

## Example

```javascript
// List the recipe types used by the current recipes.
ServerEvents.recipes(event => {
	// Print the used types to the server log.
	event.printTypes()
})
```

## What it does

Look for `All recipe types [used]` in the server log. The list included `minecraft:crafting_shaped`.
