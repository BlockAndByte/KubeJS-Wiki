---
layout: wiki
title: "Set fluid tick interval"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('fluid', event => {
  event.create('kubejs:fluid_tick').tickRate(11)
})
```

## What it does

The fluid reports a tick delay of 11 ticks.
