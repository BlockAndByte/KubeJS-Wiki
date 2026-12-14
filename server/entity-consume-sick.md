---
layout: wiki
title: "Honey clears an active poison effect"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
  const effects = new (Java.loadClass('dev.latvian.mods.kubejs.entity.EntityPotionEffectsJS'))(mob)
  effects.add('minecraft:poison', 120)
  Item.of('minecraft:honey_bottle').finishUsingItem(event.server.overworld(), mob)
  console.info('entity-consume-sick ' + (effects.isActive('minecraft:poison')))
})
```

## What it does

Gives an unspawned chicken Poison for 120 ticks and immediately finishes using honey. The check for Poison returns `false`.
