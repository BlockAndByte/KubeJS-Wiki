---
layout: wiki
title: "Reuse a vanilla painting asset"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.registry('minecraft:painting_variant', event => {
  event.create('kubejs:painting_asset').size(2, 2).assetId('minecraft:fire')
})

ServerEvents.loaded(event => {
  const value = Registry.of('minecraft:painting_variant').get('kubejs:painting_asset')
  console.info('reg-painting-asset ' + (value.assetId()))
})
```

## What it does

Sets the registered painting’s asset ID to `minecraft:fire`. This does not add it to a placement tag.
