---
title: Turn off the correct tool requirement
topic_id: core.startup.block-tool-option
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-tool-option.example
section: Startup scripts
related:
  - core.startup.block-tagblock
  - core.startup.block-tagitem
  - core.startup.block-crop-sound
  - core.startup.block-glass-sound
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_tool_option with the settings below.
	event.create('kubejs:block_tool_option').requiresTool().requiresTool(false)
})
```

## What it does

Enables and then disables the correct-tool requirement. The final flag is `false`.
