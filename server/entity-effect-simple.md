---
layout: wiki
title: "Add a default effect"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
  const effects = new (Java.loadClass('dev.latvian.mods.kubejs.entity.EntityPotionEffectsJS'))(mob)
  const id = 'minecraft:speed'
  effects.add(id)
  console.info('entity-effect-simple ' + (effects.getDuration(id)))
})
```

## What it does

This example uses an unspawned chicken. The one-argument `add` call gave Speed a duration of 200 ticks.
