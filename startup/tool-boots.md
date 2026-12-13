---
layout: wiki
title: "Choose a boots material"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:tool_boots', 'boots').material('iron')
})
```

## What it does

Using the iron material sets the maximum damage value to 195 for this armor item.
