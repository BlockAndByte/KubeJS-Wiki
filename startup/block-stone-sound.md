---
layout: wiki
title: "Use stone block sounds"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_stone_sound').stoneSoundType()
})
```

## What it does

The registered block uses `minecraft:block.stone.break` for its break sound.
