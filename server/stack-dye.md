---
layout: wiki
title: "Dye a leather chestplate"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const stack = Item.of('minecraft:leather_chestplate', {
    'minecraft:dyed_color': 0x12AB34
  })
  console.info('stack-dye ' + (stack.toItemString()))
})
```

## What it does

Stores the color `#12AB34` as the integer `1223476` on a leather chestplate.

## Issues

> On the tested build, calling `stack.setDyedColor(0x12AB34)` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
