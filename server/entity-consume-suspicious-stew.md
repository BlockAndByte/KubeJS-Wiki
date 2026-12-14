---
layout: wiki
title: "Suspicious stew leaves a bowl"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
  const stack = Item.of('minecraft:suspicious_stew')
  const left = stack.finishUsingItem(event.server.overworld(), mob)
  console.info('entity-consume-suspicious-stew ' + (left.isEmpty() ? 'empty' : left.getId()))
})
```

## What it does

Finishes using one item on an unspawned chicken. The returned stack contains `minecraft:bowl`. This direct call skips the normal use delay.
