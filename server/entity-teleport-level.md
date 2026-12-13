---
layout: wiki
title: "Move an entity in its level"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const level = event.server.overworld()
  const mob = level.getBlock(0, 0, 0).createEntity('minecraft:chicken')
  mob.teleportToLevel(level, 1, 60, 2, 0, 0)
  console.info('entity-teleport-level ' + (mob.getX() + ' / ' + mob.getY() + ' / ' + mob.getZ()))
})
```

## What it does

This example uses an unspawned chicken. The entity’s coordinates changed to `(1, 60, 2)` in the same level.
