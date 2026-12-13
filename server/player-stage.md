---
layout: wiki
title: "Read player stages"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:emerald_block', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const block = event.getBlock()
  const player = event.player
  const stages = player.getStages()
  console.info('player-stage ' + ([stages.getAll().size(), stages.has('example_stage'), stages.getPlayer() == null].join(' / ')))
})
```

## What it does

The synthetic player had an empty stage collection and no `example_stage`. Its stage collection returned `null` for the owner. Check for a player before reading a name from this value.
