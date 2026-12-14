---
layout: wiki
title: "Read the use duration of a honey bottle"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
  const stack = Item.of('minecraft:honey_bottle')
  console.info('entity-consume-honey ' + (stack.getUseDuration(mob)))
})
```

## What it does

The use duration for the unspawned chicken is 40 ticks (2 seconds at 20 ticks per second).
