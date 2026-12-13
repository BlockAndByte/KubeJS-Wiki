---
layout: wiki
title: "Select an item with a seed"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const items = Registry.of('minecraft:item')
  console.info('reg-random ' + ([items.containsValue(items.getRandom()), items.getId(items.getRandom(Utils.newRandom(7))), items.getId(items.getRandom(Utils.newRandom(7)))].join(' / ')))
})
```

## What it does

The unseeded pick belonged to the item registry. Starting two independent random sources with the same seed selected the same ID in the test pack.
