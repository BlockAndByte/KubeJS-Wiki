---
layout: wiki
title: "Attach an attribute to monsters"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('attribute', event => {
  event.create('kubejs:attribute_monster').range(1, 0, 4).attachToMonsters()
})
```

## What it does

A zombie had the new attribute. A chicken and a cow did not.
