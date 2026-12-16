---
layout: wiki
title: "Register an unbreakable block"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_unbreakable with the settings below.
	event.create('kubejs:block_unbreakable').unbreakable()
})
```

## What it does

The default state reports a destroy speed of `-1`, the unbreakable hardness value.
