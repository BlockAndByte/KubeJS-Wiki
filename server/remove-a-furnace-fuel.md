---
layout: wiki
title: "Remove a furnace fuel"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Generate the data files configured below.
ServerEvents.generateData('after_mods', event => {
	// Remove furnace fuel using the values below.
	event.removeFurnaceFuel('minecraft:stick')
})
```

## What it does

Removes the stick fuel entry from the NeoForge furnace fuel data map. Coal remains a fuel.
