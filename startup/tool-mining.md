---
layout: wiki
title: "Set tool mining speed"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:tool_mining', 'pickaxe').modifyTier(tier => tier.setSpeed(7.5))
})
```

## What it does

The pickaxe reports a destroy speed of 7.5 against vanilla stone.
