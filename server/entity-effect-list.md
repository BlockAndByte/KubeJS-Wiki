---
layout: wiki
title: "Count active effects"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
  const effects = new (Java.loadClass('dev.latvian.mods.kubejs.entity.EntityPotionEffectsJS'))(mob)
  const id = 'minecraft:speed'
  effects.add(id, 120)
  effects.add('minecraft:haste', 60)
  console.info('entity-effect-list ' + (effects.getActive().size()))
})
```

## What it does

This example uses an unspawned chicken. The active collection contains two effects after adding Speed and Haste.
