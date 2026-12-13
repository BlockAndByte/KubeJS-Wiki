---
layout: wiki
title: "Read the registry behind a tag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const items = Registry.of('minecraft:item')
  const planks = items.getValues('#minecraft:planks')
  console.info('reg-holders ' + ([planks.registry().key().identifier(), planks.holders().size() === planks.size()].join(' / ')))
})
```

## What it does

The planks tag belongs to the item registry. Its holder count matched its size.
