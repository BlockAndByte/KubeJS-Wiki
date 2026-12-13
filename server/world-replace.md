---
layout: wiki
title: "Replace a gold block with an oak log"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

**This replaces the gold block you right-click.** Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:gold_block', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const block = event.getBlock()
  const pos = block.getPos()
  const level = block.getLevel()
  block.set('minecraft:stone')
  const first = level.getBlock(pos).id
  block.set('minecraft:oak_log', {axis:'x'}, 3)
  const second = level.getBlock(pos).getProperties().get('axis')
  block.set('minecraft:oak_log', {axis:'z'})
  console.info('world-replace ' + (first + ' / ' + second + ' / ' + level.getBlock(pos).toBlockStateString()))
})
```

## What it does

Right-clicking **replaces the gold block**. The example first sets stone, then an X-axis log with flag 3, and finally a Z-axis log. Use a disposable block.
