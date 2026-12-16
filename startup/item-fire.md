---
layout: wiki
title: "Register a fire-resistant item"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_fire with the settings below.
	event.create('kubejs:item_fire').fireResistant()
})
```

## What it does

The item’s damage resistance includes the `minecraft:is_fire` damage type tag.
