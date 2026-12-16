---
layout: wiki
title: "Give an item durability"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_durability with the settings below.
	event.create('kubejs:item_durability').maxDamage(60)
})
```

## What it does

Sets maximum damage to 60.
