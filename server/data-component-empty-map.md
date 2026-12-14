---
layout: wiki
title: "Use an empty component map"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
  console.info('data-component-empty-map ' + (Components.mapOrEmptyOf(null).isEmpty()))
})
```

## What it does

A null input produced an empty map.
