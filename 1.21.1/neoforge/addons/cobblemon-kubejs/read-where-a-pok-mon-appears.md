---
title: "Read where a Pokémon appears"
topic_id: addon.cobblemon-kubejs.read-where-a-pok-mon-appears
kind: guide
addon_id: cobblemon-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.cobblemon-kubejs.read-where-a-pok-mon-appears.example1
---

Requires [Cobblemon KubeJS 1.0.2](overview.md).

Save this in `kubejs/server_scripts/cobblemon-kubejs_read-where-a-pok-mon-appears.js`. Restart Minecraft.

## Syntax

`CobblemonEvents.pokemonSent(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `CobblemonEvents.pokemonSent` fires. |

`pokemonSent` reports the dimension and coordinates. `entityUuid` identifies the spawned entity.

## Example

```javascript
// Log the species and dimension when a player sends out a Pokémon.
CobblemonEvents.pokemonSent(event => {
	console.info('Sent: ' + event.species + ' in ' + event.dimension)
})
```

## What it does

The event reported Pikachu in the Overworld at the requested send-out coordinates. The direct recall event returned `null` for `oldEntityUuid` after the entity was removed. Both events still had the same `pokemon.uuid`.
