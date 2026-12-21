---
title: "Set the required ingredient count"
topic_id: core.server.ingredient-count
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-count.example1
---

Save this in `kubejs/server_scripts/ingredient-count.js`. Restart Minecraft and open a world.

## Syntax

`ingredient.withCount(count)`

The number of matching items required by the sized ingredient.

## Example

```javascript
// Set the required ingredient count.
ServerEvents.loaded(event => {
	console.info('ingredient-count ' + Ingredient.of('minecraft:stick').withCount(4).count())
})
```

## What it does

The sized ingredient requires four sticks. On server startup the log shows `ingredient-count 4`.
