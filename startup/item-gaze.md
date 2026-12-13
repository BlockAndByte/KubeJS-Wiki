---
layout: wiki
title: "Set gaze protection"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_gaze').protectFromGaze(true)
})
```

## What it does

The stack reports `true` for the gaze disguise check.
