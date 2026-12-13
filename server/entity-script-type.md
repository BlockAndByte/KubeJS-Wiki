---
layout: wiki
title: "Read an entity script type"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const level = event.server.overworld()
  const mob = level.getBlock(0, 0, 0).createEntity('minecraft:chicken')
  console.info('entity-script-type ' + (mob.getScriptType().name()))
})
```

## What it does

This example uses an unspawned chicken. The entity reports the `SERVER` script type.
