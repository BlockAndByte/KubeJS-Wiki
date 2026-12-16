---
layout: wiki
title: "Set a furnace fuel"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `event.setFurnaceFuel()` during server data generation to add a fuel entry.

```javascript
// Generate the data files configured below.
ServerEvents.generateData('after_mods', event => {
	// Set furnace fuel using the values below.
	event.setFurnaceFuel('minecraft:feather', '5s')
})
```

## What it does

Adds feathers to the NeoForge furnace fuel data map with a burn time of 100 game ticks.
