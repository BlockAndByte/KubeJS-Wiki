---
title: "Match both ingredients"
topic_id: core.server.ingredient-and
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-and.example1
---

Save this in `kubejs/server_scripts/ingredient-and.js`. Restart Minecraft and open a world.

## Syntax

`Ingredient.of(value).and(other).test(input)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'#minecraft:planks'` | Item, tag or list of alternatives accepted by the ingredient. |
| `other` | `'minecraft:oak_planks'` | Second ingredient condition that must also match. |
| `input` | `Item.of('minecraft:birch_planks')` | Candidate value to check against the predicate. |

The item must satisfy both ingredients. The first ingredient here is the planks tag. The second matches only oak planks.

## Example

```javascript
// Match both ingredients.
ServerEvents.loaded(event => {
	console.info('ingredient-and ' + Ingredient.of('#minecraft:planks').and('minecraft:oak_planks').test(Item.of('minecraft:birch_planks')))
})
```

## What it does

Birch planks belong to the planks tag but fail the oak-only condition. On server startup the log shows `ingredient-and false`.
