---
title: "Change natural cow spawn entries"
topic_id: addon.entityjs.change-natural-cow-spawn-entries
kind: guide
addon_id: entityjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.entityjs.change-natural-cow-spawn-entries.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/server_scripts/entityjs_change-natural-cow-spawn-entries.js`. Restart Minecraft.

## Syntax

`addSpawn(type, biomes, weight, minimum, maximum)` adds a spawn entry. `removeSpawn(type, biomes)` removes matching entries.

## Example

```javascript
// Change which biomes allow natural cow spawns.
EntityJSEvents.biomeSpawns(event => {
	// Supply the mob, biome list, spawn weight, minimum herd size and maximum herd size.
	event.addSpawn('minecraft:cow', ['minecraft:desert'], 11, 2, 4)
	// Remove only the cow entry from the plains biome.
	event.removeSpawn('minecraft:cow', ['minecraft:plains'])
})
```

## What it does

Desert spawns included cows in groups of two to four with weight 11. The plains list excluded cows and the forest list kept them. This checks the spawn lists. The usual block and light rules still apply.
