---
layout: wiki
title: "Set a sound type by name"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_sound').soundType('wood')
})
```

## What it does

The registered block uses `minecraft:block.wood.break` for its break sound.
