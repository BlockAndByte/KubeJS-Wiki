---
layout: wiki
title: "Require a correct tool for drops"
section: Startup scripts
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
