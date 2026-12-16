---
layout: wiki
title: "Allow source conversion"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_source with the settings below.
	event.create('kubejs:fluid_source').type(type => type.canConvertToSource(true))
})
```

## What it does

The fluid stack reports that conversion to a source is allowed.
