---
layout: wiki
title: "Read the NeoForge entity data compound"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().createEntity('minecraft:chicken')
  const data = mob.getForgePersistentData()
  data.putInt('garden', 3)
  console.info('entity-alias-forge ' + (mob.getForgePersistentData().getIntOr('garden', 0)))
})
```

## What it does

Writes an integer to the NeoForge data compound on an unspawned chicken, then reads 3 from the same entity. The test does not cover saving or reloading a world.
