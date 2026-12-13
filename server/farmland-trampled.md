---
layout: wiki
title: "Detect trampled farmland"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
BlockEvents.farmlandTrampled('minecraft:dirt', event => {
  console.info('farmlandTrampled ' + event.getEntity().getName().getString() + ' fell ' + event.getDistance() + ' onto ' + event.getBlock().id)
})
```

## What it does

A fall of three blocks turned farmland to dirt. This listener matched the resulting dirt and logged the entity, fall distance and resulting block ID.
