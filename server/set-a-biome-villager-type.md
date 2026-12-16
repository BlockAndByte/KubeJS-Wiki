---
layout: wiki
title: "Set a biome villager type"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Generate the data files configured below.
ServerEvents.generateData('after_mods', event => {
	// Generate the JSON resource at the supplied path.
	event.json('neoforge:data_maps/worldgen/biome/villager_types', {
		values: { 'minecraft:plains': 'minecraft:desert' }
	})
})
```

## What it does

Maps the plains biome to the desert villager type.

## Issues

> Calling `event.setVillagerType()` in `after_mods` reports a missing biome registry on this release. Generating the NeoForge data-map JSON as shown above loads the entry successfully.
