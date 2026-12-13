---
layout: wiki
title: "Use sand block sounds"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_sand_sound').sandSoundType()
})
```

## What it does

The registered block uses `minecraft:block.sand.break` for its break sound.
