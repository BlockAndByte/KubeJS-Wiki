---
layout: wiki
title: "Read the effect map"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
  const effects = new (Java.loadClass('dev.latvian.mods.kubejs.entity.EntityPotionEffectsJS'))(mob)
  const id = 'minecraft:speed'
  effects.add(id, 120)
  console.info('entity-effect-map ' + (effects.getMap().size()))
})
```

## What it does

This example uses an unspawned chicken. The effect map has one entry after adding Speed.
