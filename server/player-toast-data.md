---
layout: wiki
title: "Send a notification object"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a red wool with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:red_wool', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  player.notify({ text: 'Ready', duration: 3000 })
  console.info('player-toast-data ' + (player.getUsername()))
})
```

## What it does

Sends a notification containing **Ready**. A duration of `3000` produced three seconds in the outgoing packet.
