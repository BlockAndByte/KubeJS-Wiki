---
layout: wiki
title: "Look up the Overworld"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:emerald_block', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const block = event.getBlock()
  const player = event.player
  const server = player.getServer()
  console.info('server-level ' + ([server.getOverworld().dimension, server.getLevel("minecraft:overworld").dimension, server.getName()].join(' / ')))
})
```

## What it does

The dedicated Overworld accessor and the dimension ID lookup resolved to the same level. The last value is the server name component.
