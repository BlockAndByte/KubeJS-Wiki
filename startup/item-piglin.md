---
layout: wiki
title: "Set piglin neutrality"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_piglin').makesPiglinsNeutral(true)
})
```

## What it does

The piglin neutrality check returns `true` for this stack.
