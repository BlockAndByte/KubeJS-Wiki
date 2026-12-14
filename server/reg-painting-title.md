---
layout: wiki
title: "Set a painting title"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.registry('minecraft:painting_variant', event => {
  event.create('kubejs:painting_title').size(2, 2).assetId('minecraft:fire').title(Text.of('Fire'))
})

ServerEvents.loaded(event => {
  const value = Registry.of('minecraft:painting_variant').get('kubejs:painting_title')
  console.info('reg-painting-title ' + (value.title().get().getString()))
})
```

## What it does

Stores `Fire` as the painting title.
