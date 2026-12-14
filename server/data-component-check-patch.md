---
layout: wiki
title: "Check component patch conversion"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
  console.info('data-component-check-patch ' + (Components.tryPatchOf({ 'minecraft:damage': 4 }).isSuccess()))
})
```

## What it does

The damage object converted successfully into a patch.
