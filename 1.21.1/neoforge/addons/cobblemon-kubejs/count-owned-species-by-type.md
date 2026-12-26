---
title: "Count owned species by type"
topic_id: addon.cobblemon-kubejs.count-owned-species-by-type
kind: guide
addon_id: cobblemon-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.cobblemon-kubejs.count-owned-species-by-type.example1
---

Requires [Cobblemon KubeJS 1.0.2](overview.md).

Save this in `kubejs/server_scripts/cobblemon-kubejs_count-owned-species-by-type.js`. Restart Minecraft.

## Syntax

`CobblemonJS.pokedex.countOwnedByType(player, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `type` | `'electric'` | Pokémon type used to filter the player’s collection. |

`countOwnedByType(player, type)` filters the Pokédex by type. `countOwned(player)` counts across all types.

## Example

```javascript
// Count the Electric-type species a player owns when they join.
PlayerEvents.loggedIn(event => {
	// Pass the player and the Electric type name.
	const count = CobblemonJS.pokedex.countOwnedByType(event.player, 'electric')
	console.info('Electric species: ' + count)
})
```

## What it does

A fresh player started with zero Electric species. Giving the player a Pikachu raised the Electric count to one and left Water at zero.
