---
layout: wiki
title: "Store a swiftness potion"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const stack = Item.of('minecraft:potion', {
    'minecraft:potion_contents': { potion: 'minecraft:swiftness' }
  })
  console.info('stack-potion ' + (stack.toItemString()))
})
```

## What it does

Sets the potion ID to `minecraft:swiftness`.

## Issues

> On the tested build, calling `stack.setPotionId('minecraft:swiftness')` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
