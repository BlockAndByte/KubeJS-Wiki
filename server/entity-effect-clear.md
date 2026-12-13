---
layout: wiki
title: "Clear active effects"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
  const effects = new (Java.loadClass('dev.latvian.mods.kubejs.entity.EntityPotionEffectsJS'))(mob)
  const id = 'minecraft:speed'
  effects.add(id, 120)
  effects.clear()
  console.info('entity-effect-clear ' + (effects.isActive(id)))
})
```

## What it does

This example uses an unspawned chicken. Clears the effects. The Speed check now returns `false`.
