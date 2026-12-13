---
layout: wiki
title: "Set the use animation"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_animation').useAnimation('drink')
})
```

## What it does

The item reports `DRINK` as its use animation.
