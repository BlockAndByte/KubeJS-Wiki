---
layout: wiki
title: "Set negative attribute sentiment"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_negative with the settings below.
	event.create('kubejs:attribute_negative').range(1, 0, 4).negativeSentiment()
})
```

## What it does

The positive change style is red and the negative change style is blue.
