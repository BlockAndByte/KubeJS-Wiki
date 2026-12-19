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

```javascript
// Print feature lists by generation step.
WorldgenEvents.remove(event => {
	event.printFeatures()
	event.printFiltered()
	event.printFeatures('lakes')
	event.printFiltered('local_modifications')
	// Print feature lists by generation step.
	event.printFeaturesForType('underground_ores', 'minecraft:plains', true)
	event.printSpawns('creature')
	event.printSpawns()
})
```

## What it does

The no-argument forms of `printFeatures()` and `printFiltered()` each printed one biome per step for 11 generation steps. Filtering to lakes or local_modifications printed one additional heading each. To inspect a particular biome, pass its ID alongside the generation step.
