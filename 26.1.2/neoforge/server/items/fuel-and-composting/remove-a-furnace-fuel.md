---
title: Remove a furnace fuel
topic_id: core.server.remove-a-furnace-fuel
kind: guide
folders:
  - server_scripts
examples:
  - core.server.remove-a-furnace-fuel.example
section: Server scripts
related:
  - core.server.remove-a-compostable-item
  - core.server.set-a-compostable-item
  - core.server.set-a-furnace-fuel
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.generateData(stage, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'after_mods'` | Selects the generation stage. |
| `callback` | `event => { … }` | Runs when `ServerEvents.generateData` fires. |

`event.removeFurnaceFuel(items)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `items` | `'minecraft:stick'` | Items to remove from the furnace fuel list. |

`event.removeFurnaceFuel('minecraft:stick')` Removes sticks from the furnace fuel list.

## Example

```javascript
// Generate the data files configured below.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Remove furnace fuel using the values below.
	event.removeFurnaceFuel('minecraft:stick')
})
```

## What it does

Removes the stick fuel entry from the NeoForge furnace fuel data map. Coal remains a fuel.
