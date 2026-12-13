---
layout: wiki
title: "Create a boolean attribute"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('attribute', event => {
  event.create('kubejs:attribute_boolean').bool(true)
})
```

## What it does

The boolean attribute starts at `true`, represented by the value 1.
