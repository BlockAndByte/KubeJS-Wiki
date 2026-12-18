---
title: Require a correct tool for drops
topic_id: core.startup.block-tool
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-tool.example
section: Startup scripts
related:
  - core.startup.block-unbreakable
  - core.startup.block-collision
  - core.startup.block-button-time
  - core.startup.block-jump
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_tool with the settings below.
	event.create('kubejs:block_tool').requiresTool()
})
```

## What it does

The default state reports that drops require the correct tool. This example does not assign a tool tag.
