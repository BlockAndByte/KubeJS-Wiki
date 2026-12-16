---
layout: wiki
title: "Choose a helmet material"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_helmet with the settings below.
	event.create('kubejs:tool_helmet', 'helmet').material('iron')
})
```

## What it does

Using the iron material sets the maximum damage value to 165 for this armor item.
