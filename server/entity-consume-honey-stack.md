---
layout: wiki
title: "Three honey bottles leave two after one use"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
  const stack = Item.of('3x minecraft:honey_bottle')
  const left = stack.finishUsingItem(event.server.overworld(), mob)
  console.info('entity-consume-honey-stack ' + (left.getId() + ' / ' + left.getCount()))
})
```

## What it does

Finishes using one item from a stack of three on an unspawned chicken. The returned stack contains two items (`minecraft:honey_bottle / 2`). This checks only the returned stack.
