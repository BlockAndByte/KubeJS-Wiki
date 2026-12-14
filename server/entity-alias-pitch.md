---
layout: wiki
title: "Set entity pitch"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().createEntity('minecraft:chicken')
  mob.setPitch(30)
  console.info('entity-alias-pitch ' + (mob.getPitch()))
})
```

## What it does

This example uses an unspawned chicken. The new pitch is 30 degrees.
