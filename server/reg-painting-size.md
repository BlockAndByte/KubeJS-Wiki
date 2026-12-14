---
layout: wiki
title: "Set painting dimensions"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.registry('minecraft:painting_variant', event => {
  event.create('kubejs:painting_size').size(2, 2).assetId('minecraft:fire')
})

ServerEvents.loaded(event => {
  const value = Registry.of('minecraft:painting_variant').get('kubejs:painting_size')
  console.info('reg-painting-size ' + (value.width() + ' / ' + value.height()))
})
```

## What it does

Registers a painting variant two blocks wide and two blocks tall. The log reads both dimensions from the registry.
