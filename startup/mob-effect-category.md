---
layout: wiki
title: "Choose a neutral effect category"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('mob_effect', event => {
  event.create('kubejs:mob_effect_category').category('neutral')
})
```

## What it does

Sets the registered effect category to `NEUTRAL`.
