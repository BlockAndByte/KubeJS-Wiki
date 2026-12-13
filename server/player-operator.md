---
layout: wiki
title: "Check operator status"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a white concrete with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:white_concrete', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  console.info('player-operator ' + (player.isOp()))
})
```

## What it does

Checks whether the player is an operator. The non-operator test player returned `false`.
