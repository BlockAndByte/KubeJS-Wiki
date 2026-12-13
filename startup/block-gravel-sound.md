---
layout: wiki
title: "Use gravel block sounds"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_gravel_sound').gravelSoundType()
})
```

## What it does

The registered block uses `minecraft:block.gravel.break` for its break sound.
