---
layout: wiki
title: "Read the current menu"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a gray concrete with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:gray_concrete', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const menu = player.getOpenInventory()
  console.info('player-menu ' + (menu.containerId))
})
```

## What it does

Prints the player’s current menu ID. The test player had the personal inventory menu open and reported zero.
