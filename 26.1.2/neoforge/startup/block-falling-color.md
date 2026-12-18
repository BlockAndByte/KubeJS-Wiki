---
title: Set falling block dust color
topic_id: core.startup.block-falling-color
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-falling-color.example
section: Startup scripts
related:
  - core.startup.block-friction
  - core.startup.block-hardness
  - core.startup.block-tag
  - core.startup.block-tagblock
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_falling_color with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_falling_color', 'falling').dustColor(0x123456)
})
```

## What it does

The dust color query returns `-15584170`, the signed integer for opaque `#123456`.
