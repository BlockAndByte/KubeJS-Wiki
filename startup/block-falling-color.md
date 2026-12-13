---
layout: wiki
title: "Set falling block dust color"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_falling_color', 'falling').dustColor(0x123456)
})
```

## What it does

The dust color query returns `-15584170`, the signed integer for opaque `#123456`.
