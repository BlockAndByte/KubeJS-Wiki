---
title: "Log a newly acquired Pokémon"
topic_id: addon.cobblemon-kubejs.log-a-newly-acquired-pok-mon
kind: guide
addon_id: cobblemon-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.cobblemon-kubejs.log-a-newly-acquired-pok-mon.example1
---

Requires [Cobblemon KubeJS 1.0.2](overview.md).

Save this in `kubejs/server_scripts/cobblemon-kubejs_log-a-newly-acquired-pok-mon.js`. Restart Minecraft.

## Syntax

`CobblemonEvents.pokemonGained(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `CobblemonEvents.pokemonGained` fires. |

`pokemonGained(callback)` supplies the player, the species ID and a view of the Pokémon.

## Example

```javascript
let reported = false
// Log the first species when a player gains a party member.
CobblemonEvents.pokemonGained(event => {
	if (event.pokemon && !reported && String(event.player.uuid) == String(event.playerUuid)) {
		reported = true
		console.info('Gained: ' + event.species)
	}
})
```

## What it does

A single give command can trigger the handler twice. The flag logs just the first result for this script load. The test Pikachu had the species ID `cobblemon:pikachu`.
