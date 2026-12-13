---
layout: wiki
title: "Give an item a glint"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_glow').glow(true)
})
```

## What it does

The registered stack reports that it has a glint.
