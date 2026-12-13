---
layout: wiki
title: "Prevent valid spawn surfaces"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_spawns').noValidSpawns(true)
})
```

## What it does

The default state rejects a pig in the valid-spawn check.
