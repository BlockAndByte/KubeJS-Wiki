---
title: Remove a compostable item
topic_id: core.server.remove-a-compostable-item
kind: guide
folders:
  - server_scripts
examples:
  - core.server.remove-a-compostable-item.example
section: Server scripts
related:
  - core.server.remove-a-furnace-fuel
  - core.server.set-a-compostable-item
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Generate the data files configured below.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Remove compostable using the values below.
	event.removeCompostable('minecraft:wheat_seeds')
})
```

## What it does

Removes wheat seeds from the NeoForge compostables data map. Pumpkin seeds remain compostable.
