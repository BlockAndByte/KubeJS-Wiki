---
layout: wiki
title: "Resolve a component type"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
  console.info('data-component-type ' + (Components.wrapType('minecraft:damage') === Registry.of('minecraft:data_component_type').get('minecraft:damage')))
})
```

## What it does

The resolved damage component is the same entry as the registry lookup.
