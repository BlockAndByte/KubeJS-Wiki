---
layout: wiki
title: "Select a hotbar slot"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:emerald_block', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const block = event.getBlock()
  const player = event.player
  const selected = player.getSelectedSlot()
  player.setSelectedSlot(2)
  const changed = player.getSelectedSlot()
  player.setSelectedSlot(selected)
  console.info('player-slot ' + ([selected, changed, player.getSelectedSlot()].join(' / ')))
})
```

## What it does

Saves the selected slot, selects the third hotbar slot and restores the saved index. The log reads 0, 2, 0 if the first slot was originally active.
