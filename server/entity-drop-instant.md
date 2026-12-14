---
layout: wiki
title: "Clear the pickup delay"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const drop = event.server.overworld().createEntity('minecraft:item')
  drop.setItem(Item.of('minecraft:diamond_hoe'))
  drop.setDefaultPickUpDelay()
  drop.setNoPickUpDelay()
  console.info('entity-drop-instant ' + (drop.hasPickUpDelay()))
})
```

## What it does

The example uses a diamond hoe item entity without spawning it. Clearing the default pickup delay makes the delay check return `false`.
