---
layout: wiki
title: "Tag only the block item"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_tagitem').tagItem('kubejs:example_tagitem')
})
```

## What it does

Adds `kubejs:example_tagitem` to the inventory item only. The registered block and item tag lists were checked separately.
