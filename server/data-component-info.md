---
layout: wiki
title: "Read the component value type"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
  console.info('data-component-info ' + (Components.getTypeInfo('minecraft:damage').toString()))
})
```

## What it does

The damage value type is `java.lang.Integer`.
