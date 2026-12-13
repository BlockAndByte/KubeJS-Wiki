---
layout: wiki
title: "Use wood block sounds"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_wood_sound').woodSoundType()
})
```

## What it does

The registered block uses `minecraft:block.wood.break` for its break sound.
