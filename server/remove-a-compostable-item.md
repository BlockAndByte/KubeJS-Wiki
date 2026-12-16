---
layout: wiki
title: "Remove a compostable item"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Generate the data files configured below.
ServerEvents.generateData('after_mods', event => {
	// Remove compostable using the values below.
	event.removeCompostable('minecraft:wheat_seeds')
})
```

## What it does

Removes wheat seeds from the NeoForge compostables data map. Pumpkin seeds remain compostable.
