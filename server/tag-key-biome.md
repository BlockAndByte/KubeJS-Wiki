---
layout: wiki
title: "Create a biome tag key"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
  console.info('tag-key-biome ' + (Tags.biome('minecraft:is_overworld').location()))
})
```

## What it does

Creates a tag key and reads its location. The log shows `minecraft:is_overworld`. This checks the key independently of tag membership.
