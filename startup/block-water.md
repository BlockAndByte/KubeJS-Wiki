---
layout: wiki
title: "Enable waterlogging"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_water').waterlogged()
})
```

## What it does

Adds the `waterlogged` property to the registered block state.
