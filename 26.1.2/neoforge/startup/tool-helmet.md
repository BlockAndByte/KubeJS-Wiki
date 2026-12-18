---
title: Choose a helmet material
topic_id: core.startup.tool-helmet
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-helmet.example
section: Startup scripts
related:
  - core.startup.tool-boots
  - core.startup.tool-chestplate
  - core.startup.tool-leggings
  - core.startup.tool-animal
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_helmet with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:tool_helmet', 'helmet').material('iron')
})
```

## What it does

Using the iron material sets the maximum damage value to 165 for this armor item.
