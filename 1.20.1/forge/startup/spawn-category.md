---
title: "Choose a biome spawn category"
topic_id: core.startup.spawn-category
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.spawn-category.example1
---

Save this in `kubejs/startup_scripts/spawn-category.js`. Restart the server.

## Syntax

`WorldgenEvents.add(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `WorldgenEvents.add` fires. |

## Example

```javascript
// Change biome spawn settings at startup.
WorldgenEvents.add(event=>{
	// Configure one new spawn entry.
	event.addSpawn(spawn=>{
		spawn.biomes='minecraft:forest'
		spawn.category='monster'
		spawn.entity='minecraft:blaze'
		spawn.minCount=1
		spawn.maxCount=2
		spawn.weight=7
	})
})
```

## What it does

The forest's monster table gained a blaze entry with weight 7 and group size 1–2. The forest creature table and plains monster table had no such entry. Weight is a relative value, not a percentage. The setters resolved `creature` and `minecraft:cow` to the creature category and a cow.
