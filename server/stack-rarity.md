---
layout: wiki
title: "Set item rarity"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const stack = Item.of('minecraft:diamond_hoe', {
    'minecraft:rarity': 'epic'
  })
  console.info('stack-rarity ' + (stack.toItemString()))
})
```

## What it does

Sets the hoe’s rarity to `epic`.

## Issues

> On the tested build, calling `stack.setRarity('epic')` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
