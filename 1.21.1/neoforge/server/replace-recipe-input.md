---
title: "Replace one crafting ingredient"
topic_id: core.server.replace-recipe-input
kind: guide
folders:
  - server_scripts
examples:
  - core.server.replace-recipe-input.example1
---

Use emeralds in place of diamonds for the diamond pickaxe.

Save this in `kubejs/server_scripts/replace-recipe-input.js`. Start the server or reopen the world.

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Changes recipes as server data loads. |

`event.replaceInput(filter, match, replacement)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:diamond_pickaxe' }` | Limits the edit to one recipe ID. |
| `match` | `'minecraft:diamond'` | Selects the original input. |
| `replacement` | `'minecraft:emerald'` | Supplies the new input. |

## Example

```javascript
ServerEvents.recipes(event => {
  // Limit the input swap to the diamond pickaxe recipe.
  event.replaceInput({ id: 'minecraft:diamond_pickaxe' }, 'minecraft:diamond', 'minecraft:emerald')
})
```

## What it does

The emerald grid matched and assembled a diamond pickaxe. The original diamond grid no longer matched. The iron pickaxe recipe still produced an iron pickaxe. Both matching grids had no crafting remainders.

## Related tasks

- [Keep the inputs and change the output](replace-recipe-output.md)
- [Return an item to a crafting slot](replace-ingredient.md)
