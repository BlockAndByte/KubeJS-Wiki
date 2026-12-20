---
title: "Add a spawn entry using a string"
topic_id: core.startup.spawn-string
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.spawn-string.example1
---

Save this in `kubejs/startup_scripts/spawn-string.js`. Restart the server.

```javascript
// Register a world generation addition callback.
WorldgenEvents.add(event => {
	// Set the biome, creature category and mooshroom group sizes and weight.
	event.addSpawn('minecraft:forest','creature','minecraft:mooshroom*(2-4):37')
	// Use the creature category and pig group sizes and weight without restricting the biome.
	event.addSpawn('creature','minecraft:pig*(1-2):11')
})
```

## What it does

The string gives the entity ID, minimum and maximum group sizes, and weight. The forest received mooshrooms in groups of two to four at weight 37. The second call added pigs in groups of one to two at weight 11 in both forest and plains. The isolated test cleared the existing spawn lists first. This example leaves existing entries intact. In a separate settings object, `setInner()` selected water for the lake fluid and `setOuter()` selected stone for the barrier. This only checks the settings. The lake event still fails during startup.

## Issues

In this Forge build, `addOre()` and `addLake()` each reported an unsupported world generation error and stopped startup. The message also mentions `WorldgenEvents.add`, but the spawn helpers worked.
