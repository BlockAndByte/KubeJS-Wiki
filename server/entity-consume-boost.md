---
layout: wiki
title: "Count effects after a golden apple"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
  const stack = Item.of('minecraft:golden_apple')
  const left = stack.finishUsingItem(event.server.overworld(), mob)
  console.info('entity-consume-boost ' + (mob.getActiveEffects().size()))
})
```

## What it does

Directly finishes using a golden apple on an unspawned chicken. It has two active effects immediately afterward.
