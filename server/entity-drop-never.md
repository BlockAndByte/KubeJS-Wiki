---
layout: wiki
title: "Disable item pickup"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const drop = event.server.overworld().createEntity('minecraft:item')
  drop.setItem(Item.of('minecraft:diamond_hoe'))
  drop.setInfinitePickUpDelay()
  console.info('entity-drop-never ' + (drop.hasPickUpDelay()))
})
```

## What it does

The example uses a diamond hoe item entity without spawning it. The pickup delay check returned `true` immediately after this call. The test did not wait for a pickup attempt.
