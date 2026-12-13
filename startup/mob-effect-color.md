---
layout: wiki
title: "Set an effect color"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('mob_effect', event => {
  event.create('kubejs:mob_effect_color').color(0x12AB34)
})
```

## What it does

Stores `#12AB34` as the color value `1223476`.
