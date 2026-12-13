---
layout: wiki
title: "Generate item textures"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

```javascript
ClientEvents.generateAssets('after_mods', event => {
  event.defaultItemModel('example:gem')
  event.defaultHandheldItemModel('example:wand')
  const source = event.loadTexture('minecraft:item/diamond')
  console.info('ASSET_SOURCE ' + source)
  event.texture('example:item/gem', source.copy())
  event.texture('example:item/wand', source.copy().resize(16, 16).tint('#66ffff'))
  event.stencil('example:item/colored', 'minecraft:item/diamond', { '#ffffff': '#ff0000' })
  console.info('ASSET_MASK ' + event.mask('example:item/masked', 'minecraft:item/diamond', 'minecraft:item/stick'))
})
```

## What it does

Loads the vanilla diamond texture. The first copy supplies **gem**. A resized, tinted copy supplies **wand**. The stencil maps white to red. The mask combines the diamond and stick textures. All four PNG resources were present, measured 16 × 16 and had different byte hashes. The mask call returned `true`.

The default and handheld model helpers generated item definitions pointing to `example:item/gem` and `example:item/wand`. This creates resources only.
