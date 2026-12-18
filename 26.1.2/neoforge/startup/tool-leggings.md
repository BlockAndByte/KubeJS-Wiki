---
title: Choose a leggings material
topic_id: core.startup.tool-leggings
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-leggings.example
section: Startup scripts
related:
  - core.startup.tool-chestplate
  - core.startup.tool-helmet
  - core.startup.tool-animal
  - core.server.compare-damage-bonuses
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
