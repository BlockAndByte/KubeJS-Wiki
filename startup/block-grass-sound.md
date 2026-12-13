---
layout: wiki
title: "Use grass block sounds"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_grass_sound').grassSoundType()
})
```

## What it does

The registered block uses `minecraft:block.grass.break` for its break sound.
