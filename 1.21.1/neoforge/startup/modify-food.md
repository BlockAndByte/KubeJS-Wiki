---
title: "Change nutrition for an existing food"
topic_id: core.startup.modify-food
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.modify-food.example1
---

Give beetroot five hunger points.

Save this in `kubejs/startup_scripts/modify-food.js`. Restart Minecraft and open a world.

## Syntax

`ItemEvents.modification(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Selects existing items during startup. |

`event.modify(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:beetroot'` | Chooses beetroot. |
| `callback` | `item => { … }` | Receives the editable item. |

`item.setFood(nutrition, modifier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `nutrition` | `5` | Sets hunger points. |
| `modifier` | `0.5` | Controls the calculated saturation. |

## Example

```javascript
ItemEvents.modification(event => {
  // Select the existing ID and edit its settings.
  event.modify('minecraft:beetroot', item => {
    // Set five hunger points and a saturation multiplier of 0.5.
    item.setFood(5, 0.5)
  })
})
```

To combine settings for `minecraft:beetroot`, add these lines at the start of the `item => { … }` callback.

- `item.setBurnTime(1234)`
- `item.setCraftingRemainder('minecraft:stick')`

## What it does

Beetroot reported 5 nutrition and 5 saturation. An apple still reported 4 nutrition and about 2.4 saturation.
