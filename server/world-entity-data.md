---
layout: wiki
title: "Read back barrel data"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:barrel', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const block = event.getBlock()
  const tag = block.getEntityData()
  const before = tag.getStringOr('CustomName', 'unnamed')
  block.mergeEntityData({CustomName:'Pantry'})
  const changed = block.getEntityData().getStringOr('CustomName', 'unnamed')
  block.setEntityData(tag)
  console.info('world-entity-data ' + (before + ' / ' + changed + ' / ' + block.getEntityData().getStringOr('CustomName', 'unnamed')))
})
```

## What it does

On an unnamed test barrel, merging a custom name returned **Pantry**. Writing the saved data back restored the unnamed state. Use a spare empty barrel to try this.
