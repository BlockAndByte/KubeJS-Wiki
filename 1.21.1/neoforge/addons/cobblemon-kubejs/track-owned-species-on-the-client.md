---
title: "Track owned species on the client"
topic_id: addon.cobblemon-kubejs.track-owned-species-on-the-client
kind: guide
addon_id: cobblemon-kubejs
section: Addons
folders:
  - client_scripts
examples:
  - addon.cobblemon-kubejs.track-owned-species-on-the-client.example1
---

Requires [Cobblemon KubeJS 1.0.2](overview.md).

Save this in `kubejs/client_scripts/cobblemon-kubejs_track-owned-species-on-the-client.js`. Restart Minecraft.

## Syntax

`dex.countOwned()`

`dex.isReady()`

`countOwned()` reads the local Pokédex after `isReady()` succeeds.

## Example

```javascript
// Report changes in the number of owned species.
let lastOwned = -1
ClientEvents.tick(event => {
	// Wait for the Pokédex to finish loading.
	const dex = CobblemonClientJS.pokedex
	if (!Client.player || !dex.isReady()) return
	// Only log when the number of species changes.
	const owned = dex.countOwned()
	if (owned === lastOwned) return
	lastOwned = owned
	console.info('Owned species: ' + owned)
})
```

## What it does

With Pikachu added to an empty party, the client reported one owned species. It counted one Electric species and zero Fire species.
