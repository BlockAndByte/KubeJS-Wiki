---
layout: wiki
title: "Add an item tooltip"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_tooltip').tooltip(Text.of('Harvest'))
})
```

## What it does

The server-generated tooltip contains `Harvest` after the item name.
