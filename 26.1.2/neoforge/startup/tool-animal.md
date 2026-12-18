---
title: Choose an animal armor material
topic_id: core.startup.tool-animal
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-animal.example
section: Startup scripts
related:
  - core.startup.tool-helmet
  - core.startup.tool-leggings
  - core.server.compare-damage-bonuses
  - core.server.util-material-drops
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
