---
title: "Identify a player defeat in a wild battle"
topic_id: addon.cobblemon-kubejs.identify-a-player-defeat-in-a-wild-battle
kind: guide
addon_id: cobblemon-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.cobblemon-kubejs.identify-a-player-defeat-in-a-wild-battle.example1
---

Requires [Cobblemon KubeJS 1.0.2](overview.md).

Save this in `kubejs/server_scripts/cobblemon-kubejs_identify-a-player-defeat-in-a-wild-battle.js`. Restart Minecraft.

## Syntax

`event.isPvw` identifies a player versus wild battle. `event.defeatedPlayers` contains the defeated players.

## Example

```javascript
// Report a player defeat in a wild battle.
CobblemonEvents.battleDefeat(event => {
	if (event.isPvw && event.hasPlayerDefeat) {
		console.info('Defeated players: ' + event.defeatedPlayers.size())
	}
})
```

## What it does

A directly dispatched battle result with a wild winner and one defeated player logged one defeat. This checks the listener without running a battle simulation.
