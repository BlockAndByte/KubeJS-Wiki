---
title: "Make an item compostable"
topic_id: core.server.compost-sticks
kind: guide
folders:
  - server_scripts
examples:
  - core.server.compost-sticks.example1
---

Save this in `kubejs/server_scripts/compost-sticks.js`. Restart Minecraft and open a world.

## Syntax

`event.setCompostable(items, chance, canVillagerCompost)`

The surrounding `ServerEvents.generateData` callback runs at `'after_mods'`, after mods supply their data maps.

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `items` | `'minecraft:stick'` | The item whose entry changes. |
| `chance` | `0.5` | Probability of adding one layer, from 0 to 1. |
| `canVillagerCompost` | `true` | Whether villagers may compost the item. |

## Example

```javascript
// Apply the data change after mods load their entries.
ServerEvents.generateData('after_mods', event => {
	// Give sticks a 50% chance to add a layer and allow villagers to compost them.
	event.setCompostable('minecraft:stick', 0.5, true)
})
```

## What it does

The composting map gives a stick a 50% chance of adding a layer and enables villager composting.
