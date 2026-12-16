---
layout: wiki
title: "Make an item unstackable"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_single with the settings below.
	event.create('kubejs:item_single').unstackable()
})
```

## What it does

Limits the new item to one per stack.
