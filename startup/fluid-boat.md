---
layout: wiki
title: "Enable boat support"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('fluid', event => {
  event.create('kubejs:fluid_boat').type(type => type.supportsBoating(true))
})
```

## What it does

The boat support check returns `true`.
