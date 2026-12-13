---
layout: wiki
title: "Choose a note block instrument"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_instrument').instrument('bell')
})
```

## What it does

The default state reports `bell` for its note block instrument.
