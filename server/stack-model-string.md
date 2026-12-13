---
layout: wiki
title: "Store string model data"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const stack = Item.of('minecraft:diamond_hoe', {
    'minecraft:custom_model_data': { strings: ['harvest'] }
  })
  console.info('stack-model-string ' + (stack.toItemString()))
})
```

## What it does

Populates `strings` with `harvest` in the custom model data. The log checks the stored value only.

## Issues

> On the tested build, calling `stack.setCustomModelData('string', ['harvest'])` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
