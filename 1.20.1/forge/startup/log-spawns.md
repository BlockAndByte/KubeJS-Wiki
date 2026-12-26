---
title: "Print biome spawn lists"
topic_id: core.startup.log-spawns
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.log-spawns.example1
---

Save this in `kubejs/startup_scripts/log-spawns.js`. Restart the server.

## Syntax

`WorldgenEvents.remove(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `WorldgenEvents.remove` fires. |

`event.printSpawns()`

`event.printSpawns()` Log all spawn categories by biome.

## Example

```javascript
// Inspect world generation settings.
WorldgenEvents.remove(event=>{
	// Log all spawn categories by biome.
	event.printSpawns()
})
```

## What it does

The no-argument form printed eight categories for each of 64 biomes. Calling `event.printSpawns('creature')` printed just the creature category for each biome. Expect a long startup log.
