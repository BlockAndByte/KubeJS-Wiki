---
layout: wiki
title: "Set a button press duration"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_button_time', 'button').ticksToStayPressed(40)
})
```

## What it does

The registered button stores a press duration of 40 ticks.
