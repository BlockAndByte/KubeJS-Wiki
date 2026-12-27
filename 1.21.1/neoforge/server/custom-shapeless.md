---
title: "Load a shapeless recipe from JSON"
topic_id: core.server.custom-shapeless
kind: guide
folders:
  - server_scripts
examples:
  - core.server.custom-shapeless.example1
---

Use a recipe object to combine an apple and a carrot.

Save this in `kubejs/server_scripts/custom-shapeless.js`. Start the server or reopen the world.

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Changes recipes as server data loads. |

`event.custom(recipe).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `recipe` | `{ type: 'minecraft:crafting_shapeless', ingredients: [{ item: 'minecraft:apple' }, { item: 'minecraft:carrot' }], result: { id: 'minecraft:golden_carrot', count: 1 } }` | Describes the recipe type, inputs and output. |
| `id` | `'kubejs:orchard_mix'` | Names the recipe for later lookup. |

## Example

```javascript
ServerEvents.recipes(event => {
  event.custom({
    type: 'minecraft:crafting_shapeless',
    ingredients: [{ item: 'minecraft:apple' }, { item: 'minecraft:carrot' }],
    result: { id: 'minecraft:golden_carrot', count: 1 }
  }).id('kubejs:orchard_mix')
})
```

## What it does

The loaded recipe matched an apple and a carrot in a two-slot grid and assembled a golden carrot. The grid had no remaining items.
