---
title: "Block wand casts in high-flux chunks"
topic_id: addon.kubethaum.wand-flux
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-flux.example1
---

Use Instant Self → Heal below full health. Try casting in a chunk with less than five flux, again with at least five and once more after cleanup. The rule checks the caster’s chunk for every spell.

Save this in `kubejs/server_scripts/wand-flux.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCast(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`Aura.getFlux(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `player.level` | World containing the position. |
| `pos` | `player.blockPosition()` | Block position to inspect or change. |

## Example

```javascript
ThaumaturgeEvents.spellCast(event => {
  let player = event.getEntity()
  // Read flux at the caster's position.
  let flux = Aura.getFlux(player.level, player.blockPosition())
  if (flux < 5) return
  console.info('High flux blocked casting')
  event.cancel()
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The chunk had zero flux, then twelve and finally zero again. Both low-flux attempts healed 2.5 health and spent wand vis. The high-flux attempt left health and wand vis unchanged.
