---
layout: wiki
title: "Read the apple use animation"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
  const stack = Item.of('minecraft:apple')
  console.info('entity-consume-ordinary ' + (stack.getUseAnimation().toString()))
})
```

## What it does

The stack reports the `EAT` animation type. This reads the value on the server.
