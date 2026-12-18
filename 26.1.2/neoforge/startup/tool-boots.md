---
title: Choose a boots material
topic_id: core.startup.tool-boots
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-boots.example
section: Startup scripts
related:
  - core.server.util-tier-set-repair
  - core.server.util-tier-set-speed
  - core.startup.tool-chestplate
  - core.startup.tool-helmet
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_boots with the settings below.
	event.create('kubejs:tool_boots', 'boots').material('iron')
})
```

## What it does

Using the iron material sets the maximum damage value to 195 for this armor item.
