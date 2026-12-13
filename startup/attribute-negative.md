---
layout: wiki
title: "Set negative attribute sentiment"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('attribute', event => {
  event.create('kubejs:attribute_negative').range(1, 0, 4).negativeSentiment()
})
```

## What it does

The positive change style is red and the negative change style is blue.
