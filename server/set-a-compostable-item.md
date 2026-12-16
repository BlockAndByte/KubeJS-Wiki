---
layout: wiki
title: "Set a compostable item"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `event.setCompostable()` during server data generation. The second argument is the chance as a fraction.

```javascript
// Generate the data files configured below.
ServerEvents.generateData('after_mods', event => {
	// Set compostable using the values below.
	event.setCompostable('minecraft:feather', 0.5, true)
})
```

## What it does

Adds feathers to the NeoForge compostables data map with a 50% chance.
