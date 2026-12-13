---
layout: wiki
title: "Hide an item tooltip"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const stack = Item.of('minecraft:diamond_hoe[tooltip_display={ hide_tooltip: true }]')
  console.info('stack-hide-tooltip ' + (stack.toItemString()))
})
```

## What it does

Sets `hide_tooltip` to true on the hoe.

## Issues

> On the tested build, calling `stack.setTooltipHidden()` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
