---
layout: wiki
title: "Read the horizontal facing"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().createEntity('minecraft:chicken')
  mob.setYaw(90)
  console.info('entity-alias-face ' + (mob.getHorizontalFacing().name()))
})
```

## What it does

This example uses an unspawned chicken. At yaw 90 the horizontal facing is west.
