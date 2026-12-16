---
layout: wiki
title: "Choose a leggings material"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_leggings with the settings below.
	event.create('kubejs:tool_leggings', 'leggings').material('iron')
})
```

## What it does

Using the iron material sets the maximum damage value to 225 for this armor item.
