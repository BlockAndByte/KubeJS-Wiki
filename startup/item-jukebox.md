---
layout: wiki
title: "Choose a jukebox song"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_jukebox').jukeboxPlayable('minecraft:cat')
})
```

## What it does

The jukebox component references the vanilla `minecraft:cat` song.
