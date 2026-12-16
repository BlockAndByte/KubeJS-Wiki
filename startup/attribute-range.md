---
layout: wiki
title: "Set an attribute range"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_range with the settings below.
	event.create('kubejs:attribute_range').range(3, 1, 9)
})
```

## What it does

Sets the default to 3, the minimum to 1 and the maximum to 9.
