---
layout: wiki
title: "Register a beneficial effect"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('mob_effect', event => {
  event.create('kubejs:mob_effect_beneficial').beneficial()
})
```

## What it does

The registered effect returns `true` for the beneficial check.
