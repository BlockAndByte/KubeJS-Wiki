---
layout: wiki
title: "Parse a component ID"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
  const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
  console.info('data-component-read-type ' + (Components.readComponentType(new Reader('minecraft:damage')) === Registry.of('minecraft:data_component_type').get('minecraft:damage')))
})
```

## What it does

The component read from the string matches the damage registry entry.
