---
layout: wiki
title: "Tag only the block"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_tagblock').tagBlock('kubejs:example_tagblock')
})
```

## What it does

Adds `kubejs:example_tagblock` to the block only. The registered block and item tag lists were checked separately.
