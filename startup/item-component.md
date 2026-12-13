---
layout: wiki
title: "Set an item component"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_component').component('minecraft:enchantment_glint_override', true)
})
```

## What it does

The item’s default components include an enchantment glint override set to `true`.
