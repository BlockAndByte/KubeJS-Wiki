---
layout: wiki
title: "Tag a block and its item"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_tag with the settings below.
	event.create('kubejs:block_tag').tag('kubejs:example_tag')
})
```

## What it does

Adds `kubejs:example_tag` to both the block and its inventory item. The registered block and item tag lists were checked separately.
