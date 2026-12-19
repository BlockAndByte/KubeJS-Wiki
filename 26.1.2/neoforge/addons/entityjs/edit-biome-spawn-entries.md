---
title: Edit biome spawn entries
topic_id: addon.entityjs.edit-biome-spawn-entries
kind: guide
addon_id: entityjs
folders:
  - server_scripts
examples:
  - addon.entityjs.edit-biome-spawn-entries.example
section: Addons
---

Put this example in `kubejs/server_scripts/`.

```javascript
// Handle EntityJSEvents.biomeSpawns with the callback below.
EntityJSEvents.biomeSpawns(event => {
	// Add spawn using the values below.
	// Entity type, biomes, weight, min count, max count.
	event.addSpawn('minecraft:pig', ['minecraft:desert'], 7, 2, 3)
	// Remove spawn using the values below.
	// Entity type, biomes.
	event.removeSpawn('minecraft:pig', ['minecraft:plains'])
})
```

Registers a pig spawn entry with weight 7 in deserts and removes pigs from the plains spawn list. These changes were verified in the loaded biome tables.
