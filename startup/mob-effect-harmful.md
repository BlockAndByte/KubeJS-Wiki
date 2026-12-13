---
layout: wiki
title: "Register a harmful effect"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('mob_effect', event => {
  event.create('kubejs:mob_effect_harmful').harmful()
})
```

## What it does

Sets the registered effect category to `HARMFUL`.
