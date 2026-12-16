---
layout: wiki
title: "Create a boolean attribute"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_boolean with the settings below.
	event.create('kubejs:attribute_boolean').bool(true)
})
```

## What it does

The boolean attribute starts at `true`, represented by the value 1.
