---
layout: wiki
title: "Hide additional item details"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:golden_boots', item => {
    item.setAdditionalTooltipHidden()
  })
})
```

## What it does

The tooltip display on golden boots lists five hidden components.
