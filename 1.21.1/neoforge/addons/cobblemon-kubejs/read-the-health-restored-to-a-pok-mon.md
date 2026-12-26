---
title: "Read the health restored to a Pokémon"
topic_id: addon.cobblemon-kubejs.read-the-health-restored-to-a-pok-mon
kind: guide
addon_id: cobblemon-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.cobblemon-kubejs.read-the-health-restored-to-a-pok-mon.example1
---

Requires [Cobblemon KubeJS 1.0.2](overview.md).

Save this in `kubejs/server_scripts/cobblemon-kubejs_read-the-health-restored-to-a-pok-mon.js`. Restart Minecraft.

## Syntax

`CobblemonEvents.pokemonHealed(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `CobblemonEvents.pokemonHealed` fires. |

`pokemonHealed` reports the Pokémon and amount healed. `isFullHeal` indicates a full heal.

## Example

```javascript
// Handle full heals separately from fixed amounts.
CobblemonEvents.pokemonHealed(event => {
	console.info(event.isFullHeal ? 'Full heal' : 'Restored health: ' + event.amount)
})
```

## What it does

A Pikachu missing five health points regained five. The event reported `isFullHeal` as true and `amount` as −1 to indicate a full heal. Check the flag before displaying the amount. Healing the party returned one for the affected member.
