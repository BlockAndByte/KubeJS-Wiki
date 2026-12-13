---
layout: wiki
title: "Allow walking on powder snow"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_snow').canWalkOnPowderedSnow(true)
})
```

## What it does

The powder snow check returns `true` for this stack.
