---
layout: wiki
title: "Add to a player statistic"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a light gray wool with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:light_gray_wool', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const stats = player.getStats()
  const jump = Utils.getStat(Java.loadClass('net.minecraft.stats.Stats').JUMP)
  const before = stats.get(jump)
  stats.add(jump, 2)
  const changed = stats.get(jump)
  stats.set(jump, before)
  console.info('player-stat-add ' + ([changed - before, stats.get(jump) === before].join(' / ')))
})
```

## What it does

Adds two to the jump statistic, measures the increase and restores the saved count. The final comparison confirmed that the counter matched the starting value.
