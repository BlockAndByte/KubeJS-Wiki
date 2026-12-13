---
layout: wiki
title: "Register an unbreakable block"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_unbreakable').unbreakable()
})
```

## What it does

The default state reports a destroy speed of `-1`, the unbreakable hardness value.
