---
layout: wiki
title: "Configure a block item"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_item with the settings below.
	event.create('kubejs:block_item').item(item => item.maxStackSize(16))
})
```

## What it does

Sets the corresponding block item’s stack limit to 16.
