---
title: "Look up a nearby biome with MoreJS"
topic_id: addon.morejs.look-up-a-nearby-biome-with-morejs
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.look-up-a-nearby-biome-with-morejs.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_look-up-a-nearby-biome-with-morejs.js`. Restart Minecraft.

## Syntax

`MoreUtils.findBiome(origin, level, biomes, radius)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `origin` | `origin` | Position from which to start the biome search. |
| `level` | `event.level` | World where the operation takes place. |
| `biomes` | `[biome]` | Biomes accepted as search results. |
| `radius` | `32` | Maximum distance to search from the origin. |

`MoreUtils.findBiome(origin, level, biomes, radius)` searches for a matching block position. Check for a missing result before using it.

## Example

```javascript
// Look up a nearby position in the player's current biome.
PlayerEvents.loggedIn(event => {
	// Start at the player's block.
	const origin = event.player.blockPosition()
	// Read the current biome ID.
	const biome = event.level.getBiome(origin).getRegisteredName()
	// Supply the start, server level, biome IDs and search radius.
	const found = MoreUtils.findBiome(origin, event.level, [biome], 32)
	console.info('Nearby biome found: ' + (found != null))
})
```

## What it does

The returned location belonged to the requested biome. Searching for the End biome from the Overworld returned no position.
