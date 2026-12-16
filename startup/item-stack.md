---
layout: wiki
title: "Set a stack limit"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_stack with the settings below.
	event.create('kubejs:item_stack').maxStackSize(24)
})
```

## What it does

Sets the new item’s stack limit to 24.
