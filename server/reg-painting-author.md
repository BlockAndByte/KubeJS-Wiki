---
layout: wiki
title: "Set a painting author"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.registry('minecraft:painting_variant', event => {
  event.create('kubejs:painting_author').size(2, 2).assetId('minecraft:fire').author(Text.of('Example Artist'))
})

ServerEvents.loaded(event => {
  const value = Registry.of('minecraft:painting_variant').get('kubejs:painting_author')
  console.info('reg-painting-author ' + (value.author().get().getString()))
})
```

## What it does

Sets the author field to the example text `Example Artist`.
