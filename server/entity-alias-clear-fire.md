---
layout: wiki
title: "Clear an entity fire timer"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().createEntity('minecraft:chicken')
  mob.setRemainingFireTicks(80)
  mob.extinguish()
  console.info('entity-alias-clear-fire ' + (mob.getRemainingFireTicks()))
})
```

## What it does

This example uses an unspawned chicken. The fire timer went from 80 ticks to zero.
