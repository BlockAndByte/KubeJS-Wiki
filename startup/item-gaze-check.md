---
layout: wiki
title: "Check gaze protection"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_gaze_check').protectFromGaze((stack, wearer, entity) => stack.getCount() === 1)
})
```

## What it does

The callback checks the stack count. The gaze disguise query accepted a one-item stack.
