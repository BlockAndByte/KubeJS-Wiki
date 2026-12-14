---
layout: wiki
title: "Build a component patch"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
  console.info('data-component-patch ' + (Components.patchOf({ 'minecraft:damage': 4 }).getPatch('minecraft:damage').get()))
})
```

## What it does

The patch contains a damage override of 4. Use `getPatch` to read the optional override.
