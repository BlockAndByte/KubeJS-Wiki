---
layout: wiki
title: "Set blast resistance"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_resistance').resistance(12)
})
```

## What it does

The registered block reports a blast resistance of 12.
