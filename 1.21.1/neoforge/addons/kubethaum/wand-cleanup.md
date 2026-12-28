---
title: "Remove up to three flux after an instant cast"
topic_id: addon.kubethaum.wand-cleanup
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-cleanup.example1
---

Use Instant Self → Heal in a chunk with five flux. Try an empty wand first, refill it and cast three more times. This removes flux from the caster’s chunk on every successful instant cast. The script does not check for a hit.

Save this in `kubejs/server_scripts/wand-cleanup.js`. Open a test world to load it. Use a wand without vis for the first attempt and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCasted(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`Aura.drainFlux(level, pos, amount, simulate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `player.level` | World containing the position. |
| `pos` | `pos` | Block position to inspect or change. |
| `amount` | `3` | Flux to request. |
| `simulate` | `false` | Use true to preview or false to apply the drain. |

## Example

```javascript
ThaumaturgeEvents.spellCasted(event => {
  if (event.getStyleName() !== 'instant') return
  let player = event.getEntity()
  let pos = player.blockPosition()
  // Apply the drain and use the amount actually removed.
  let removed = Aura.drainFlux(player.level, pos, 3, false)
  console.info('Flux removed ' + removed)
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The empty wand left all five flux in place. Funded casts removed three, then two, then zero. All three funded casts still healed and used wand vis.
