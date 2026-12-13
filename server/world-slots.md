---
layout: wiki
title: "Read a barrel inventory"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:barrel', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const block = event.getBlock()
  console.info('world-slots ' + (block.getInventory().getSlots() + ' / ' + block.getInventory('up').getSlots()))
})
```

## What it does

The barrel exposed 27 slots through both the default inventory and the top side.
