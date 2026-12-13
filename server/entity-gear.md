---
layout: wiki
title: "Set and read equipment"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const level = event.server.overworld()
  const mob = level.getBlock(0, 0, 0).createEntity('minecraft:chicken')
  mob.setItemSlot('head', Item.of('minecraft:iron_helmet'))
  console.info('entity-gear ' + (mob.getItemBySlot('head').id))
})
```

## What it does

This example uses an unspawned chicken. The head slot returns an iron helmet after the assignment.
