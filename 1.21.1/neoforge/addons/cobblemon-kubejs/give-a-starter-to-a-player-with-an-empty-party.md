---
title: "Give a starter to a player with an empty party"
topic_id: addon.cobblemon-kubejs.give-a-starter-to-a-player-with-an-empty-party
kind: guide
addon_id: cobblemon-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.cobblemon-kubejs.give-a-starter-to-a-player-with-an-empty-party.example1
---

Requires [Cobblemon KubeJS 1.0.2](overview.md).

Save this in `kubejs/server_scripts/cobblemon-kubejs_give-a-starter-to-a-player-with-an-empty-party.js`. Restart Minecraft.

## Syntax

`CobblemonJS.admin.givePokemon(player, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `properties` | `'pikachu level=12 shiny=false'` | Species and other properties used to create the Pokémon. |

`givePokemon(player, properties)` adds a Pokémon and returns its details. The properties string includes a species and optional settings.

## Example

```javascript
// Give a starter only when the player has an empty party.
PlayerEvents.loggedIn(event => {
	// Read the party slots before granting a starter.
	const party = CobblemonJS.pokemon.getParty(event.player)
	for (let member of party) {
		if (member != null) return
	}
	// Supply the player and the species, level and shiny setting.
	const starter = CobblemonJS.admin.givePokemon(event.player, 'pikachu level=12 shiny=false')
	console.info('Starter: ' + starter.species)
})
```

## What it does

The player received a level 12 Pikachu. This example checks the current party on every login. Moving all party members into storage can make the player eligible again.
