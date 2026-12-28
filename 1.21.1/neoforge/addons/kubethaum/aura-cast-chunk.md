---
title: "Compare two ways to look up a caster’s aura chunk"
topic_id: addon.kubethaum.aura-cast-chunk
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.aura-cast-chunk.example1
---

Cast Instant Self → Heal in a loaded chunk. Compare the base, vis and flux values from the chunk object and the individual aura helpers in the same callback.

Save this in `kubejs/server_scripts/aura-cast-chunk.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCasted(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`Aura.of(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `player.level` | World containing the position. |
| `pos` | `player.blockPosition()` | Block position to inspect or change. |

`Aura.getAuraBase(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |

`Aura.getVis(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |

`Aura.getFlux(level, pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |

## Example

```javascript
ThaumaturgeEvents.spellCasted(event => {
  let player = event.getEntity()
  // Look up the chunk at the player's block position.
  let local = Aura.of(player.level, player.blockPosition())
  if (!local) return
  let level = player.level
  let pos = player.blockPosition()
  // Compare the base capacity.
  let base = local.getBase() === Aura.getAuraBase(level, pos)
  // Compare available vis.
  let vis = local.getVis() === Aura.getVis(level, pos)
  // Compare flux.
  let flux = local.getFlux() === Aura.getFlux(level, pos)
  console.info('Aura comparison ' + base + ' ' + vis + ' ' + flux)
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The two lookups agreed on base, vis and flux after a successful cast.

## Issues

In KubeThaum 1.4, passing the chunk coordinates from `local.getChunkPos()` into `Aura.of` raised an ambiguous method error in Rhino. Use the player’s block position as shown.
