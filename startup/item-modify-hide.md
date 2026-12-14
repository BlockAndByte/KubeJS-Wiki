---
layout: wiki
title: "Hide the default tooltip"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:kelp', item => {
    item.setTooltipHidden()
  })
})
```

## What it does

The kelp tooltip display component has its hide flag enabled.
