---
layout: wiki
title: "Check which clock setTime changes"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

**Use a disposable test world.** This temporarily changes the world game counter. Right-click a mossy cobblestone with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:mossy_cobblestone', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const level = event.getLevel()
  const data = level.getLevelData()
  const before = data.getGameTime()
  const daylight = level.getOverworldClockTime()
  let result
  try {
    level.setTime(before + 10)
    result = (data.getGameTime() - before) + ' / ' + (daylight === level.getOverworldClockTime())
  } finally {
    level.setTime(before)
  }
  console.info('level-time-check ' + (result + ' / ' + (data.getGameTime() === before)))
})
```

## What it does

`setTime` advanced the level game counter by 10 and left the Overworld clock unchanged. The `finally` block restored the counter. The log reads `10 / true / true`.
