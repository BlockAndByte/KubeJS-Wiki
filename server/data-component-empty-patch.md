---
layout: wiki
title: "Use an empty component patch"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
  console.info('data-component-empty-patch ' + (Components.patchOrEmptyOf(null).isEmpty()))
})
```

## What it does

A null input produced an empty patch.
