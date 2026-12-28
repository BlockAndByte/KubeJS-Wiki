---
title: "Add flux after a funded instant cast"
topic_id: addon.kubethaum.aura-cast-flux
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.aura-cast-flux.example1
---

Use a disposable world. This script pollutes the caster’s chunk after each instant cast. Try Instant Self → Heal with an empty wand and again with a funded wand.

Save this in `kubejs/server_scripts/aura-cast-flux.js`. Open a test world to load it. Use a wand without vis for the first attempt and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCasted(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`Aura.polluteAura(level, pos, amount, option)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `player.level` | World containing the position. |
| `pos` | `player.blockPosition()` | Block position to inspect or change. |
| `amount` | `2` | Flux requested at the casting position. |
| `option` | `false` | False in the tested two-point pollution call. |

## Example

```javascript
ThaumaturgeEvents.spellCasted(event => {
  if (event.getStyleName() !== 'instant') return
  let player = event.getEntity()
  // Request two points of pollution at the caster.
  Aura.polluteAura(player.level, player.blockPosition(), 2, false)
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The empty wand produced no flux. The funded cast healed the player and increased flux by two.
