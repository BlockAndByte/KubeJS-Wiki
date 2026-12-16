---
layout: wiki
title: "Set gaze protection"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_gaze with the settings below.
	event.create('kubejs:item_gaze').protectFromGaze(true)
})
```

## What it does

The stack reports `true` for the gaze disguise check.
