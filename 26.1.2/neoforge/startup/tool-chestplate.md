---
title: Choose a chestplate material
topic_id: core.startup.tool-chestplate
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-chestplate.example
section: Startup scripts
related:
  - core.server.util-tier-set-speed
  - core.startup.tool-boots
  - core.startup.tool-helmet
  - core.startup.tool-leggings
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
