---
title: "Clear spawn entries from every biome"
topic_id: core.startup.remove-every-spawn
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.remove-every-spawn.example1
---

Save this in `kubejs/startup_scripts/remove-every-spawn.js`. Restart the server.

## Syntax

`event.removeAllSpawns()`

Clears spawn entries across all biomes. This script adds no replacements.

## Example

```javascript
// Handle world generation removals.
WorldgenEvents.remove(event=>{
	// Clear the spawn lists for all biomes.
	event.removeAllSpawns()
})
```

## What it does

All 64 registered biomes had zero spawn entries across all mob categories. This check covers biome spawn lists only.
