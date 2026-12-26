---
title: "Remove a biome spawn"
topic_id: core.startup.remove-biome-spawn
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.remove-biome-spawn.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/remove-biome-spawn.js`

## Syntax

`event.removeSpawns(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `settings => { … }` | Selects spawn rules to remove from the biome. |

`event.removeSpawns(callback)` narrows removal by biome and mob.

## Example

```javascript
// Remove a biome spawn.
WorldgenEvents.remove(event => {
	// Limit spawn removal to the requested biome and mob.
	event.removeSpawns(settings => {
		settings.biomes = 'minecraft:forest'
		settings.mobs = 'minecraft:pig'
	})
	console.info('removed')
})
```

## What it does

Set `settings.biomes` to `'minecraft:forest'` and `settings.mobs` to `'minecraft:pig'` in the `event.removeSpawns` callback. The original forest listed pigs and sheep. After the change the forest still listed sheep but no pigs. The removal settings began with all biomes and mobs eligible. Limit both filters before applying the change.
