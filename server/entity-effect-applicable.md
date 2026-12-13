---
layout: wiki
title: "Check if an effect can apply"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
  const effects = new (Java.loadClass('dev.latvian.mods.kubejs.entity.EntityPotionEffectsJS'))(mob)
  const id = 'minecraft:speed'
  const Effect = Java.loadClass('net.minecraft.world.effect.MobEffectInstance')
  console.info('entity-effect-applicable ' + (effects.isApplicable(new Effect(id, 120))))
})
```

## What it does

This example uses an unspawned chicken. The chicken accepts the supplied Speed instance. The check does not apply the effect.
