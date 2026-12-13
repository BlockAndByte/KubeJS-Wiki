---
layout: wiki
title: "Disable entity pushing"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('fluid', event => {
  event.create('kubejs:fluid_push').type(type => type.canPushEntity(false))
})
```

## What it does

The entity push check returns `false`.
