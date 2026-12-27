---
title: "Change the result of one recipe"
topic_id: core.server.replace-recipe-output
kind: guide
folders:
  - server_scripts
examples:
  - core.server.replace-recipe-output.example1
---

Keep the wooden pickaxe pattern and change what it makes.

Save this in `kubejs/server_scripts/replace-recipe-output.js`. Start the server or reopen the world.

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Changes recipes as server data loads. |

`event.replaceOutput(filter, match, replacement)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:wooden_pickaxe' }` | Limits the edit to one recipe ID. |
| `match` | `'minecraft:wooden_pickaxe'` | Selects the original output. |
| `replacement` | `'minecraft:diamond_hoe'` | Supplies the new output. |

## Example

```javascript
ServerEvents.recipes(event => {
  // Change the result of the wooden pickaxe recipe only.
  event.replaceOutput({ id: 'minecraft:wooden_pickaxe' }, 'minecraft:wooden_pickaxe', 'minecraft:diamond_hoe')
})
```

## What it does

The oak plank and stick grid matched the wooden pickaxe recipe and assembled a diamond hoe. The iron pickaxe recipe still produced an iron pickaxe. Both matching grids had no crafting remainders.
