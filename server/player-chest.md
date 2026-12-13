---
layout: wiki
title: "Open a one-row chest menu"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a magenta concrete with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:magenta_concrete', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  player.openChestGUI(Text.of('Garden'), 1, menu => {})
  console.info('player-chest ' + (player.containerMenu.slots.size()))
})
```

## What it does

Opens a chest menu with nine slots. The server menu contained 45 slots including the 36 player inventory slots.
