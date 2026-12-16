---
layout: wiki
title: "Turn off the correct tool requirement"
section: Startup scripts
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
