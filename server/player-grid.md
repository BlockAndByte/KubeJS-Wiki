---
layout: wiki
title: "Read the open inventory"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:emerald_block', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const block = event.getBlock()
  const player = event.player
  console.info('player-grid ' + ([player.getOpenInventory().containerId, player.getCraftingGrid().getWidth(), player.getCraftingGrid().getHeight()].join(' / ')))
})
```

## What it does

The open menu ID was zero. The personal crafting grid was two slots wide and two slots high.
