---
layout: wiki
title: "Inspect a data map value"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const items = Registry.of('minecraft:item')
  const compost = items.getDataMap('neoforge:compostables')
  const entry = compost.iterator().next()
  console.info('data-item ' + ([items.containsValue(entry.element()), entry.data().chance() >= 0, entry.data().chance() <= 1].join(' / ')))
})
```

## What it does

Reads the first entry in the compostables map. Its element belonged to the item registry and the recorded chance was between zero and one inclusive.
