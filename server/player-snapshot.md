---
layout: wiki
title: "Capture and restore inventory contents"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

**Use a disposable test world.** Start with an empty inventory. This creates a diamond hoe and temporarily clears your inventory. Right-click a cyan concrete with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:cyan_concrete', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  if (!player.getInventory().isEmpty()) return
  player.getInventory().setItem(0, Item.of('minecraft:diamond_hoe'))
  const contents = player.captureInventory(false)
  const cleared = player.getInventory().isEmpty()
  player.getInventory().setItem(0, contents.removeItemNoUpdate(0))
  console.info('player-snapshot ' + (cleared + ' / ' + player.getInventory().getItem(0).id))
})
```

## What it does

Runs with an empty inventory. It places a diamond hoe in slot zero, captures the non-equipment contents and confirms the inventory was cleared. It then takes the hoe out of the captured container and puts it back in slot zero.
