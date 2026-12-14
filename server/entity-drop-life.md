---
layout: wiki
title: "Set an item entity lifespan"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const drop = event.server.overworld().createEntity('minecraft:item')
  drop.setItem(Item.of('minecraft:diamond_hoe'))
  drop.setLifespan(400)
  console.info('entity-drop-life ' + (drop.getLifespan()))
})
```

## What it does

The example uses a diamond hoe item entity without spawning it. The item reports a lifespan of 400 ticks.
