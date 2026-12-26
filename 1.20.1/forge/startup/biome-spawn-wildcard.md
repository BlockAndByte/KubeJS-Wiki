---
title: "Select all or no biomes"
topic_id: core.startup.biome-spawn-wildcard
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.biome-spawn-wildcard.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/biome-spawn-wildcard.js`

## Syntax

`WorldgenEvents.add(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `WorldgenEvents.add` fires. |

`add(biomes, entity)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `biomes` | `'*'` | Biomes in which this spawn rule applies. |
| `entity` | `'pig'` | Entity to use for this operation. |

## Example

```javascript
// Select all or no biomes.
WorldgenEvents.add(event => {
	function add(filter, mob) {
		// Add the given creature with the selected biome filter.
		event.addSpawn(s => {
			s.biomes = filter
			s.category = 'creature'
			s.entity = 'minecraft:' + mob
			s.minCount = 1
			s.maxCount = 2
			s.weight = 8
		})
	}
	// Select all or no biomes.
	add('*', 'pig')
	// Select all or no biomes.
	add('-', 'chicken')
	// Select all or no biomes.
	add(['minecraft:forest', 'minecraft:plains'], 'cow')
	// Select all or no biomes.
	add({ or: ['minecraft:forest', 'minecraft:plains'], not: 'minecraft:forest' }, 'rabbit')
	// Select all or no biomes.
	add('/.*forest/', 'fox')
	// Select all or no biomes.
	add('#minecraft:is_forest', 'sheep')
})
```

## What it does

Using `*` as the biome filter added pigs in all four sampled biomes. Using `-` for chickens added none. A list containing the forest and plains IDs added cows in exactly those two biomes.
