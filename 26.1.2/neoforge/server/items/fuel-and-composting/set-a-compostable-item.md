---
title: Set a compostable item
topic_id: core.server.set-a-compostable-item
kind: guide
folders:
  - server_scripts
examples:
  - core.server.set-a-compostable-item.example
section: Server scripts
related:
  - core.server.remove-a-compostable-item
  - core.server.remove-a-furnace-fuel
  - core.server.set-a-furnace-fuel
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `event.setCompostable()` during server data generation. The second argument is the chance as a fraction.

## Syntax

`ServerEvents.generateData(stage, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'after_mods'` | Selects the generation stage. |
| `callback` | `event => { … }` | Runs when `ServerEvents.generateData` fires. |

`event.setCompostable(items, chance, canVillagerCompost)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `items` | `'minecraft:feather'` | Items that can be composted. |
| `chance` | `0.5` | Chance of raising the compost level when the item is added. |
| `canVillagerCompost` | `true` | Controls whether villagers can compost these items. |

`event.setCompostable('minecraft:feather', 0.5, true)` Select feathers, set a 50% chance and allow villagers to compost them.

## Example

```javascript
// Generate the data files configured below.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Set compostable using the values below.
	// Select feathers, set a 50% chance and allow villagers to compost them.
	event.setCompostable('minecraft:feather', 0.5, true)
})
```

## What it does

Adds feathers to the NeoForge compostables data map with a 50% chance.
