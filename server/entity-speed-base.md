---
layout: wiki
title: "Set base movement speed"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const level = event.server.overworld()
  const mob = level.getBlock(0, 0, 0).createEntity('minecraft:chicken')
  mob.getAttribute('minecraft:movement_speed').setBaseValue(0.25)
  console.info('entity-speed-base ' + (mob.getAttribute('minecraft:movement_speed').getBaseValue()))
})
```

## What it does

This example uses an unspawned chicken. The movement speed attribute reports a base value of `0.25`.
