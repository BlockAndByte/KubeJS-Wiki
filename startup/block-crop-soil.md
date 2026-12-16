---
layout: wiki
title: "Set a crop survival rule"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_soil with the settings below.
	event.create('kubejs:block_crop_soil', 'crop').survive(() => true)
})
```

## What it does

The callback accepted the test position where a default crop failed its survival check. This rule always returns `true`.
