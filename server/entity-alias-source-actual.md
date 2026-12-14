---
layout: wiki
title: "Read the causing entity"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().createEntity('minecraft:chicken')
  const source = mob.damageSources().mobAttack(mob)
  console.info('entity-alias-source-actual ' + (source.getActual() === mob))
})
```

## What it does

This example uses an unspawned chicken. The causing entity of this direct damage source is the chicken. The script applies no damage.
