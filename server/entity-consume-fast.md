---
layout: wiki
title: "Read the use duration of dried kelp"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
  const stack = Item.of('minecraft:dried_kelp')
  console.info('entity-consume-fast ' + (stack.getUseDuration(mob)))
})
```

## What it does

The use duration for the unspawned chicken is 16 ticks (0.8 seconds at 20 ticks per second).
