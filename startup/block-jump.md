---
layout: wiki
title: "Set a jump factor"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_jump').jumpFactor(1.4)
})
```

## What it does

Sets the jump factor to approximately 1.4.
