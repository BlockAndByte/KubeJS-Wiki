---
layout: wiki
title: "Set positive attribute sentiment"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('attribute', event => {
  event.create('kubejs:attribute_positive').range(1, 0, 4).sentiment('positive')
})
```

## What it does

The positive change style is blue and the negative change style is red.
