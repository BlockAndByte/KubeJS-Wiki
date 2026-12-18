---
title: Assign both block and item tags
topic_id: core.startup.block-tagboth
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-tagboth.example
section: Startup scripts
related:
  - core.startup.block-view
  - core.startup.block-traits-dry
  - core.startup.block-traits-solid
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_tagboth with the settings below.
	event.create('kubejs:block_tagboth').tagBoth('kubejs:example_tagboth')
})
```

## What it does

Adds `kubejs:example_tagboth` to both the block and its inventory item. The registered block and item tag lists were checked separately.
