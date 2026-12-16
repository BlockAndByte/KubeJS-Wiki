---
layout: wiki
title: "Choose a chestplate material"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_chestplate with the settings below.
	event.create('kubejs:tool_chestplate', 'chestplate').material('iron')
})
```

## What it does

Using the iron material sets the maximum damage value to 240 for this armor item.
