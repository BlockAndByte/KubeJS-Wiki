---
layout: wiki
title: "Set an active effect amplifier"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
  const effects = new (Java.loadClass('dev.latvian.mods.kubejs.entity.EntityPotionEffectsJS'))(mob)
  const id = 'minecraft:speed'
  effects.add(id, 120, 1)
  console.info('entity-effect-amplifier ' + (effects.getActive(id).getAmplifier()))
})
```

## What it does

This example uses an unspawned chicken. The Speed instance reports amplifier 1, corresponding to Speed II.
