---
layout: wiki
title: "Read persistent entity data"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an oak log with your main hand. The example uses an unspawned entity. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:oak_log', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const block = event.getBlock()
  const mob = block.createEntity('minecraft:chicken')
  mob.persistentData.putInt('visits', 3)
  console.info('entity-persistent ' + (mob.persistentData.getIntOr('visits', 0)))
})
```

## What it does

Writes an integer to the new chicken’s persistent data and reads it back immediately. The example does not spawn or save the entity.
