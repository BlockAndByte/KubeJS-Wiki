---
title: "Compare generation features before and after filtering"
topic_id: core.startup.feature-logs
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.feature-logs.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/feature-logs.js`

## Syntax

`event.removeFeatureById(step, ids)` has no biome restriction. The forest filter limits the printed information only.

## Example

```javascript
// Compare generation features before and after filtering.
WorldgenEvents.remove(event => {
	// Compare generation features before and after filtering.
	event.printFeatures('underground_ores', 'minecraft:forest')
	// Compare generation features before and after filtering.
	event.removeFeatureById('underground_ores', ['minecraft:ore_diamond'])
	// Compare generation features before and after filtering.
	event.printFiltered('underground_ores', 'minecraft:forest')
})
```

## What it does

Use `event.printFeatures('underground_ores', 'minecraft:forest')` for the original list and `event.printFiltered('underground_ores', 'minecraft:forest')` for the resulting list. Both headings in the startup log are identical. The original list appeared first.
