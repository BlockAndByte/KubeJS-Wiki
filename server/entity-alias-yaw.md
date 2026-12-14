---
layout: wiki
title: "Set entity yaw"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().createEntity('minecraft:chicken')
  mob.setYaw(45)
  console.info('entity-alias-yaw ' + (mob.getYaw()))
})
```

## What it does

This example uses an unspawned chicken. The new yaw is 45 degrees.
