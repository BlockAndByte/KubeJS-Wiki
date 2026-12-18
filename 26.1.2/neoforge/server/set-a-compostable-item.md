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

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `event.setCompostable()` during server data generation. The second argument is the chance as a fraction.

```javascript
// Generate the data files configured below.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Set compostable using the values below.
	// Items, chance, can villager compost.
	event.setCompostable('minecraft:feather', 0.5, true)
})
```

## What it does

Adds feathers to the NeoForge compostables data map with a 50% chance.
