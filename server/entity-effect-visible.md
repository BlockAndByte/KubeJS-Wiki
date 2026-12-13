---
layout: wiki
title: "Control ambient effects and particles"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
  const effects = new (Java.loadClass('dev.latvian.mods.kubejs.entity.EntityPotionEffectsJS'))(mob)
  const id = 'minecraft:speed'
  effects.add(id, 120, 1, true, false)
  console.info('entity-effect-visible ' + (effects.getActive(id).isAmbient() + ' / ' + effects.getActive(id).isVisible()))
})
```

## What it does

This example uses an unspawned chicken. The effect reports ambient mode enabled and particle visibility disabled.
