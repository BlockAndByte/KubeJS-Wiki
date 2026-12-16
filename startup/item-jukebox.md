---
layout: wiki
title: "Choose a jukebox song"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_jukebox with the settings below.
	event.create('kubejs:item_jukebox').jukeboxPlayable('minecraft:cat')
})
```

## What it does

The jukebox component references the vanilla `minecraft:cat` song.
