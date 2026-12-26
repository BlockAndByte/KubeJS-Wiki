---
title: "Print feature lists by generation step"
topic_id: core.startup.report-features
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.report-features.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/report-features.js`

## Syntax

`WorldgenEvents.remove(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `WorldgenEvents.remove` fires. |

`event.printFeatures()`

`event.printFeatures(printFeatures)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `printFeatures` | `'lakes'` | Generation step whose features should be printed. |

## Example

```javascript
// Print feature lists by generation step.
WorldgenEvents.remove(event => {
	// Print all original features.
	event.printFeatures()
	// Compare the filtered list.
	event.printFiltered()
	// Show lake features.
	event.printFeatures('lakes')
	// Inspect filtered local modifications.
	event.printFiltered('local_modifications')
	// Print feature lists by generation step.
	event.printFeaturesForType('underground_ores', 'minecraft:plains', true)
	// Print creature spawns.
	event.printSpawns('creature')
	// List all spawn categories.
	event.printSpawns()
})
```

## What it does

The no-argument forms of `printFeatures()` and `printFiltered()` each printed one biome per step for 11 generation steps. Filtering to lakes or local_modifications printed one additional heading each. To inspect a particular biome, pass its ID alongside the generation step.

## Adding features

Printing a generation step works even when the corresponding feature cannot be added. On this Forge build, `addOre()` and `addLake()` each stopped startup with an unsupported world generation error. The lake settings accepted water through `setInner()` and stone through `setOuter()`, but those settings alone did not create a lake.

[Adding biome spawns](spawn-string.md) worked in the same build.
