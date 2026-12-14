---
layout: wiki
title: "Honey leaves an active speed effect"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
  const effects = new (Java.loadClass('dev.latvian.mods.kubejs.entity.EntityPotionEffectsJS'))(mob)
  effects.add('minecraft:speed', 120)
  Item.of('minecraft:honey_bottle').finishUsingItem(event.server.overworld(), mob)
  console.info('entity-consume-keep ' + (effects.isActive('minecraft:speed')))
})
```

## What it does

Gives an unspawned chicken Speed for 120 ticks and immediately finishes using honey. The check for Speed returns `true`.
