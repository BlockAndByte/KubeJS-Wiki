---
layout: wiki
title: "Find a block by its entity"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:barrel', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const block = event.getBlock()
  const player = event.player
  const level = block.getLevel()
  console.info('level-barrel ' + ([level['getBlock(net.minecraft.world.level.block.entity.BlockEntity)'](block.getEntity()).id, level.getDimension()].join(' / ')))
})
```

## What it does

The lookup returned a barrel in the Overworld. The bracketed method signature selects the block-entity overload explicitly.

## Issues

> Calling `level.getBlock(block.getEntity())` directly was ambiguous in this build. Selecting the overload by its Java signature worked.
