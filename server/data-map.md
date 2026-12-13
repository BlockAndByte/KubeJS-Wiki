---
layout: wiki
title: "Inspect data map entries"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const items = Registry.of('minecraft:item')
  const compost = items.getDataMap('neoforge:compostables')
  console.info('data-map ' + ([compost.keys().count(), compost.byKey().size(), compost.iterator().hasNext(), compost.registry().key().identifier(), compost.type().id()].join(' / ')))
})
```

## What it does

The key stream and backing map returned the same count. The iterator had an entry, and the compostables map belonged to the item registry.
