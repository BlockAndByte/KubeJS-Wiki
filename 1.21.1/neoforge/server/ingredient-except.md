---
title: "Exclude an ingredient"
topic_id: core.server.ingredient-except
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-except.example1
---

Save this in `kubejs/server_scripts/ingredient-except.js`. Restart Minecraft and open a world.

## Syntax

`ingredient.except(other)`

Keep matches for the first ingredient unless the second ingredient also matches. The first ingredient here is the planks tag. The second matches only oak planks.

## Example

```javascript
// Exclude an ingredient.
ServerEvents.loaded(event => {
	console.info('ingredient-except ' + Ingredient.of('#minecraft:planks').except('minecraft:oak_planks').test(Item.of('minecraft:birch_planks')))
})
```

## What it does

Birch planks remain in the selection because the exclusion removes only oak planks. On server startup the log shows `ingredient-except true`.
