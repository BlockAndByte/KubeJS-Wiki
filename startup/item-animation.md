---
layout: wiki
title: "Set the use animation"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_animation with the settings below.
	event.create('kubejs:item_animation').useAnimation('drink')
})
```

## What it does

The item reports `DRINK` as its use animation.
