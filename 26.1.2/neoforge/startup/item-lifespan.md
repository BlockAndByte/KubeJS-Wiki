---
title: Set dropped item lifespan
topic_id: core.startup.item-lifespan
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-lifespan.example
section: Startup scripts
related:
  - core.startup.item-fuel
  - core.startup.item-component
  - core.startup.item-width
  - core.startup.item-eat-time
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_lifespan with the settings below.
	event.create('kubejs:item_lifespan').getEntityLifespan(900)
})
```

## What it does

The dropped item lifespan query returns 900 ticks.
