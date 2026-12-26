---
title: "Read a Pokédex ownership change"
topic_id: addon.cobblemon-kubejs.read-a-pok-dex-ownership-change
kind: guide
addon_id: cobblemon-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.cobblemon-kubejs.read-a-pok-dex-ownership-change.example1
---

Requires [Cobblemon KubeJS 1.0.2](overview.md).

Save this in `kubejs/server_scripts/cobblemon-kubejs_read-a-pok-dex-ownership-change.js`. Restart Minecraft.

## Syntax

`CobblemonEvents.pokedexChanged(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `CobblemonEvents.pokedexChanged` fires. |

`pokedexChanged` supplies the affected player, species, form and progress. `isOwned` and `isCaught` both report ownership in this build.

## Example

```javascript
// Report when a player’s Pokédex records an owned Eevee.
CobblemonEvents.pokedexChanged(event => {
	if (event.species != 'cobblemon:eevee' || !event.isOwned) return
	console.info('Eevee entry: ' + event.knowledge)
})
```

## What it does

Giving the player an Eevee set its entry to `owned`. The default Eevee form returned `Normal`. The seen, caught and owned flags were all true even though the player received it without a capture.
