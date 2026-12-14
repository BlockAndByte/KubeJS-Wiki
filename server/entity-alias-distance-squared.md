---
layout: wiki
title: "Measure squared entity distance"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().createEntity('minecraft:chicken')
  const cow = event.server.overworld().createEntity('minecraft:cow')
  mob.setPos(0, 64, 0)
  cow.setPos(3, 64, 4)
  console.info('entity-alias-distance-squared ' + (mob.distanceToEntitySqr(cow)))
})
```

## What it does

This example uses an unspawned chicken. The squared distance between the two entities is 25.
