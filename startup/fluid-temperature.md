---
layout: wiki
title: "Set fluid temperature"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('fluid', event => {
  event.create('kubejs:fluid_temperature').type(type => type.temperature(330))
})
```

## What it does

Sets the registered fluid type’s temperature to 330.
