---
layout: wiki
title: "Start a hand swing"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const level = event.server.overworld()
  const mob = level.getBlock(0, 0, 0).createEntity('minecraft:chicken')
  mob.swing('main_hand')
  console.info('entity-swing ' + (mob.swinging))
})
```

## What it does

This example uses an unspawned chicken. The main-hand swing sets the entity’s swinging flag to `true`.
