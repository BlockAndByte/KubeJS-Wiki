---
layout: wiki
title: "Allow sight through a block"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_view with the settings below.
	event.create('kubejs:block_view').viewBlocking(false)
})
```

## What it does

The view-blocking check returns `false` for the default state.
