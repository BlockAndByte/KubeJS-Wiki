---
layout: wiki
title: "Compare entity teams"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().createEntity('minecraft:chicken')
  const other = event.server.overworld().createEntity('minecraft:cow')
  console.info('entity-alias-same-team ' + (mob.isOnSameTeam(other)))
})
```

## What it does

This example uses an unspawned chicken. Two entities with no team assigned returned `false`.
