---
layout: wiki
title: "Choose an animal armor material"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_animal with the settings below.
	event.create('kubejs:tool_animal', 'animal_armor').material('iron')
})
```

## What it does

Using the iron material sets the maximum damage value to 240 for this armor item.
