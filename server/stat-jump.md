---
layout: wiki
title: "Check the jump statistic"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:emerald_block', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const block = event.getBlock()
  const player = event.player
  const stats = player.getStats()
  const jump = Utils.getStat(Java.loadClass('net.minecraft.stats.Stats').JUMP)
  console.info('stat-jump ' + ([stats.get(jump), stats.getJumps()].join(' / ')))
})
```

## What it does

The registered jump statistic and the jump helper both returned zero for the test player.
