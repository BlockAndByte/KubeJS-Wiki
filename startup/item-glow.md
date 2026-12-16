---
layout: wiki
title: "Give an item a glint"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_glow with the settings below.
	event.create('kubejs:item_glow').glow(true)
})
```

## What it does

The registered stack reports that it has a glint.
