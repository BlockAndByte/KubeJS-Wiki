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

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `event.setFurnaceFuel()` during server data generation to add a fuel entry.

```javascript
// Generate the data files configured below.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Set furnace fuel using the values below.
	// Items, ticks.
	event.setFurnaceFuel('minecraft:feather', '5s')
})
```

## What it does

Adds feathers to the NeoForge furnace fuel data map with a burn time of 100 game ticks.
