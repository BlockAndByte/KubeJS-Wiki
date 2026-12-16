---
layout: wiki
title: "Tag only the block item"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_tagitem with the settings below.
	event.create('kubejs:block_tagitem').tagItem('kubejs:example_tagitem')
})
```

## What it does

Adds `kubejs:example_tagitem` to the inventory item only. The registered block and item tag lists were checked separately.
