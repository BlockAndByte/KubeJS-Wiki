---
title: "Match either ingredient"
topic_id: core.server.ingredient-or
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-or.example1
---

Save this in `kubejs/server_scripts/ingredient-or.js`. Restart Minecraft and open a world.

## Syntax

`Ingredient.of(value).or(other).test(input)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'#minecraft:planks'` | Item, tag or list of alternatives accepted by the ingredient. |
| `other` | `'minecraft:oak_planks'` | Alternative ingredient to accept. |
| `input` | `Item.of('minecraft:birch_planks')` | Candidate value to check against the predicate. |

The item can satisfy either ingredient. The first ingredient here is the planks tag. The second matches only oak planks.

## Example

```javascript
// Match either ingredient.
ServerEvents.loaded(event => {
	console.info('ingredient-or ' + Ingredient.of('#minecraft:planks').or('minecraft:oak_planks').test(Item.of('minecraft:birch_planks')))
})
```

## What it does

Birch planks pass because membership in the planks tag is enough. On server startup the log shows `ingredient-or true`.
