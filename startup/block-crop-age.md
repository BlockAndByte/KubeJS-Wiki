---
layout: wiki
title: "Choose a crop age limit"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_crop_age', 'crop').age(5)
})
```

## What it does

The registered crop reports a maximum age of 5.
