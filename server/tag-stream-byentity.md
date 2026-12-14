---
layout: wiki
title: "Read tags by entity"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
  console.info('tag-stream-byentity ' + (Tags.byEntity(event.server.overworld().createEntity('minecraft:zombie')).anyMatch(key => String(key.location()) === 'minecraft:undead')))
})
```

## What it does

Searches the tag stream for `minecraft:undead`. The example found the tag and logged `true`.
