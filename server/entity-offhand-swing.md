---
layout: wiki
title: "Swing the off hand"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const level = event.server.overworld()
  const mob = level.getBlock(0, 0, 0).createEntity('minecraft:chicken')
  mob.swing('off_hand')
  console.info('entity-offhand-swing ' + (mob.swingingArm.name()))
})
```

## What it does

This example uses an unspawned chicken. The swinging arm reports `OFF_HAND`.
