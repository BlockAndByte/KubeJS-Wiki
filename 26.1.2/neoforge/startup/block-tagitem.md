---
title: Tag only the block item
topic_id: core.startup.block-tagitem
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-tagitem.example
section: Startup scripts
related:
  - core.startup.block-tag
  - core.startup.block-tagblock
  - core.startup.block-tool-option
  - core.startup.block-falling-color
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_tagitem with the settings below.
	event.create('kubejs:block_tagitem').tagItem('kubejs:example_tagitem')
})
```

## What it does

Adds `kubejs:example_tagitem` to the inventory item only. The registered block and item tag lists were checked separately.
