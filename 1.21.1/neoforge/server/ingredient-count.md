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

`Ingredient.of(value).withCount(count).count()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:stick'` | Item, tag or list of alternatives accepted by the ingredient. |
| `count` | `4` | Number of items in the resulting stack. |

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
