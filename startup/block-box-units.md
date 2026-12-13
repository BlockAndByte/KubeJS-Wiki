---
layout: wiki
title: "Define a normalized shape"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_box_units').box(0, 0, 0, 1, 0.5, 1, false)
})
```

## What it does

Passing `false` as the seventh argument makes a height of `0.5` produce a half-block outline.
