---
layout: wiki
title: "Prevent item despawning"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const drop = event.server.overworld().createEntity('minecraft:item')
  drop.setItem(Item.of('minecraft:diamond_hoe'))
  drop.setNoDespawn()
  console.info('entity-drop-keep ' + (drop.getAge()))
})
```

## What it does

The example uses a diamond hoe item entity without spawning it. The item’s age changed to the no-despawn sentinel `-32768`.
