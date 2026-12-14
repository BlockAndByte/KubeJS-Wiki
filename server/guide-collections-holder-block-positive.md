---
layout: wiki
title: "Check tag membership for an oak log"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
ServerEvents.loaded(event => {
  var obj = Block.getBlock('minecraft:oak_log')
  console.info('Check tag membership for an oak log (holder block positive) = ' + (obj.hasTag('minecraft:logs')))
})

ServerEvents.loaded(event => {
  var obj = Block.getBlock('minecraft:oak_log')
  console.info('Check tag membership for an oak log (holder block negative) = ' + (obj.hasTag('minecraft:missing_example')))
})
```

## What it does

The first lookup finds the expected tag. The second returns `false` for the missing tag ID.
