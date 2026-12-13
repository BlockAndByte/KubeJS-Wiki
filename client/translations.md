---
layout: wiki
title: "Add English translations"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

```javascript
ClientEvents.lang('en_us', event => {
  event.add('example.single', 'Single')
  event.add('example', 'example.named', 'Named')
  event.addAll({ 'example.first': 'First', 'example.second': 'Second' })
  event.addAll('example', { 'example.third': 'Third' })
  event.add('item.minecraft.diamond_hoe', 'Garden Hoe')
  event.renameBlock('minecraft:stone', 'Grey Stone')
  event.renameEntity('minecraft:cow', 'Dairy Cow')
  event.renameBiome('minecraft:plains', 'Grassland')
  event.painting('minecraft:kebab', 'Lunch', 'Artist')
  console.info('LANG_RAW ' + event.lang() + ' ' + event.map().size())
})
```

## What it does

Adds a single translation with `add` or several with `addAll`. Both accept an optional namespace as the first argument. In US English the hoe became **Garden Hoe**, stone became **Grey Stone**, the cow became **Dairy Cow** and the plains became **Grassland**. The painting title became **Lunch** and the author **Artist**. The last line prints the language and current translation map size.

## Issues

> Calling `event.renameItem('minecraft:diamond_hoe', 'Garden Hoe')` during initial loading raised `Components not bound yet` in this build. The example uses the item translation key directly, which worked at startup.
