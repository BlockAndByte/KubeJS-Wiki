---
title: "Filter a spawn entry by biome"
topic_id: core.startup.biome-spawn-filter
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.biome-spawn-filter.example1
---

Save this in `kubejs/startup_scripts/biome-spawn-filter.js`. Restart the server.

## Syntax

`WorldgenEvents.add(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `WorldgenEvents.add` fires. |

`add(biomes, entity)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `biomes` | `{or:['minecraft:forest','minecraft:plains'],not:'minecraft:forest'}` | Biomes in which this spawn rule applies. |
| `entity` | `'rabbit'` | Entity to use for this operation. |

## Example

```javascript
// Add a biome spawn rule at startup.
WorldgenEvents.add(event=>{
	// Take a biome filter and the creature name.
	function add(filter,mob){
		// Configure a new creature spawn entry.
		event.addSpawn(s=>{
			s.biomes=filter
			s.category='creature'
			s.entity='minecraft:'+mob
			s.minCount=1
			s.maxCount=2
			s.weight=8
		})
	}
	// Select forest or plains, exclude forest, and add rabbits.
	add({or:['minecraft:forest','minecraft:plains'],not:'minecraft:forest'},'rabbit')
})
```

## What it does

The rabbit entry appeared in plains and stayed out of forest, birch forest and desert. The list in `or` selects either ID, then `not` excludes forest. The helper adds a creature entry for groups of one or two with weight 8. The test cleared existing spawn lists to isolate results. This example leaves other entries alone.
