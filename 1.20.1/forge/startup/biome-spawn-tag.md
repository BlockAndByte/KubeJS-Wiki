---
title: "Select a biome tag for spawns"
topic_id: core.startup.biome-spawn-tag
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.biome-spawn-tag.example1
---

Save this in `kubejs/startup_scripts/biome-spawn-tag.js`. Restart the server.

## Syntax

`WorldgenEvents.add(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `WorldgenEvents.add` fires. |

`add(biomes, entity)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `biomes` | `'#minecraft:is_forest'` | Biomes in which this spawn rule applies. |
| `entity` | `'sheep'` | Entity to use for this operation. |

## Example

```javascript
// Register a biome spawn rule.
WorldgenEvents.add(event=>{
	// Take a biome filter and the creature name.
	function add(filter,mob){
		// Build one creature entry.
		event.addSpawn(s=>{
			s.biomes=filter
			s.category='creature'
			s.entity='minecraft:'+mob
			s.minCount=1
			s.maxCount=2
			s.weight=8
		})
	}
	// Use the forest biome tag and add sheep.
	add('#minecraft:is_forest','sheep')
})
```

## What it does

The sheep rule using `#minecraft:is_forest` matched both forest and birch forest. Plains and desert stayed outside the tag. In the same four biomes, the regular expression `/.*forest/` matched the same pair. The two filters may differ in other biomes.
