---
layout: wiki
title: "Register a pillar"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_type_pillar', 'pillar')
})
```

## What it does

Registers `kubejs:block_type_pillar` with the following state properties — `axis`. The matching inventory item uses the same ID.
