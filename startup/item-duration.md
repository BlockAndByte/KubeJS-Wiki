---
layout: wiki
title: "Set the use duration"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_duration').useDuration((stack, user) => 45)
})
```

## What it does

The duration callback returns 45 ticks.
