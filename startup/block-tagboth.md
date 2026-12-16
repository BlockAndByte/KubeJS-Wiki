---
layout: wiki
title: "Assign both block and item tags"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_tagboth with the settings below.
	event.create('kubejs:block_tagboth').tagBoth('kubejs:example_tagboth')
})
```

## What it does

Adds `kubejs:example_tagboth` to both the block and its inventory item. The registered block and item tag lists were checked separately.
