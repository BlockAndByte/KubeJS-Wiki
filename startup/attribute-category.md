---
layout: wiki
title: "Attach an attribute by category"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('attribute', event => {
  event.create('kubejs:attribute_category').range(1, 0, 4).attachToCategory('creature')
})
```

## What it does

The creature category included a chicken and a cow. A zombie did not receive the attribute.
