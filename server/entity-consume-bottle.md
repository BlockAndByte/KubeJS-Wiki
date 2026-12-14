---
layout: wiki
title: "Read the honey bottle use animation"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
  const stack = Item.of('minecraft:honey_bottle')
  console.info('entity-consume-bottle ' + (stack.getUseAnimation().toString()))
})
```

## What it does

The stack reports the `DRINK` animation type. This reads the value on the server.
