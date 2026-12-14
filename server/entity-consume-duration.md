---
layout: wiki
title: "Read the use duration of an apple"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
  const stack = Item.of('minecraft:apple')
  console.info('entity-consume-duration ' + (stack.getUseDuration(mob)))
})
```

## What it does

The use duration for the unspawned chicken is 32 ticks (1.6 seconds at 20 ticks per second).
