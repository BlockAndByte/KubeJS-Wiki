---
layout: wiki
title: "Read entity NBT"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an oak log with your main hand. The example uses an unspawned entity. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:oak_log', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const block = event.getBlock()
  const mob = block.createEntity('minecraft:chicken')
  const data = mob.getNbt()
  mob.mergeNbt({Silent:true})
  const quiet = mob.isSilent()
  mob.setNbt(data)
  console.info('entity-nbt ' + ([quiet, mob.isSilent()].join(' / ')))
})
```

## What it does

Saves the new chicken’s tag, merges the silent flag and restores the initial tag. The silence check changed from true to false.
