---
layout: wiki
title: "Create an item tag key"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
  console.info('tag-key-item ' + (Tags.item('minecraft:planks').location()))
})
```

## What it does

Creates a tag key and reads its location. The log shows `minecraft:planks`. This checks the key independently of tag membership.
