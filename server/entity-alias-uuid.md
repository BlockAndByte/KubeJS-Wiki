---
layout: wiki
title: "Read an entity UUID"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().createEntity('minecraft:chicken')
  console.info('entity-alias-uuid ' + (mob.getUuid().toString() === String(mob.getStringUuid())))
})
```

## What it does

This example uses an unspawned chicken. The UUID object and the string UUID agree.
