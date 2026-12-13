---
layout: wiki
title: "Use crop block sounds"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_crop_sound').cropSoundType()
})
```

## What it does

The registered block uses `minecraft:block.crop.break` for its break sound.
