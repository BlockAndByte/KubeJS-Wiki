---
layout: wiki
title: "Use glass block sounds"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_glass_sound').glassSoundType()
})
```

## What it does

The registered block uses `minecraft:block.glass.break` for its break sound.
