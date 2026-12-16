---
layout: wiki
title: "Remove fire resistance"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_fire_option with the settings below.
	event.create('kubejs:item_fire_option').fireResistant(true).fireResistant(false)
})
```

## What it does

Enables fire resistance and then clears it. The final item has no damage resistance component.
