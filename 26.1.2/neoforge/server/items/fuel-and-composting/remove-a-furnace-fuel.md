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
