---
layout: wiki
title: "Enable boat support"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_boat with the settings below.
	event.create('kubejs:fluid_boat').type(type => type.supportsBoating(true))
})
```

## What it does

The boat support check returns `true`.
