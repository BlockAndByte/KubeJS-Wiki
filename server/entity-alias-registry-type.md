---
layout: wiki
title: "Read the entity type object"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().createEntity('minecraft:chicken')
  console.info('entity-alias-registry-type ' + (Registry.of('minecraft:entity_type').getId(mob.getEntityType())))
})
```

## What it does

This example uses an unspawned chicken. The registry resolves the entity type to `minecraft:chicken`.
