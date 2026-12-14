---
layout: wiki
title: "Read tags by block state"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
  console.info('tag-stream-byblockstate ' + (Tags.byBlockState(Block.getBlock('minecraft:oak_log').defaultBlockState()).anyMatch(key => String(key.location()) === 'minecraft:logs')))
})
```

## What it does

Searches the tag stream for `minecraft:logs`. The example found the tag and logged `true`.
