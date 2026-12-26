---
title: Set a furnace fuel
topic_id: core.server.set-a-furnace-fuel
kind: guide
folders:
  - server_scripts
examples:
  - core.server.set-a-furnace-fuel.example
section: Server scripts
related:
  - core.server.remove-a-furnace-fuel
  - core.server.set-a-compostable-item
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `event.setFurnaceFuel()` during server data generation to add a fuel entry.

## Syntax

`ServerEvents.generateData(stage, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'after_mods'` | Selects the generation stage. |
| `callback` | `event => { … }` | Runs when `ServerEvents.generateData` fires. |

`event.setFurnaceFuel(items, ticks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `items` | `'minecraft:feather'` | Items to register as furnace fuel. |
| `ticks` | `'5s'` | Number of ticks the item burns as fuel. |

`event.setFurnaceFuel('minecraft:feather', '5s')` Use feathers as fuel and set the burn time to five seconds.

## Example

```javascript
// Generate the data files configured below.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Use feathers as fuel and set the burn time to five seconds.
	event.setFurnaceFuel('minecraft:feather', '5s')
})
```

## What it does

Adds feathers to the NeoForge furnace fuel data map with a burn time of 100 game ticks.
