---
title: "Read a player’s party"
topic_id: addon.cobblemon-kubejs.read-a-player-s-party
kind: guide
addon_id: cobblemon-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.cobblemon-kubejs.read-a-player-s-party.example1
---

Requires [Cobblemon KubeJS 1.0.2](overview.md).

Save this in `kubejs/server_scripts/cobblemon-kubejs_read-a-player-s-party.js`. Restart Minecraft.

## Syntax

`CobblemonJS.pokemon.getParty(player)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |

`getParty(player)` returns six slots, including empty ones. Count only non-null entries to get the party size.

## Example

```javascript
// Check how many party members the player has at login.
PlayerEvents.loggedIn(event => {
	// Read the player's current party.
	const party = CobblemonJS.pokemon.getParty(event.player)
	let count = 0
	for (let entry of party) {
		if (entry != null) count++
	}
	console.info('Party members: ' + count)
})
```

## What it does

The player started with an empty party. Adding one level 20 Pokémon increased the count to one. Its UUID matched both party and combined lookups. The PC remained empty.
