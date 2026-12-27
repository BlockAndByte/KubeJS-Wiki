---
title: "Detect when a player eats an apple"
topic_id: core.server.food-eaten
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-eaten.example1
---

Log a message after an apple is eaten.

Save this in `kubejs/server_scripts/food-eaten.js`. Start the server or reopen the world.

## Syntax

`ItemEvents.foodEaten(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:apple'` | Limits the listener to apples. |
| `callback` | `event => { … }` | Runs when the apple is eaten. |

`console.info(message)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `message` | `'Ate an apple'` | Writes a confirmation to the server log. |

## Example

```javascript
// Listen only for consumption of an apple.
ItemEvents.foodEaten('minecraft:apple', event => {
  console.info('Ate an apple')
})
```

## What it does

Finishing apple use for a player raised hunger from 6 to 10 and logged `Ate an apple` once.
