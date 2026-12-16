---
layout: wiki
title: "Add a fluid tag"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_tag with the settings below.
	event.create('kubejs:fluid_tag').tag('kubejs:sample_fluids')
})
```

## What it does

The source fluid’s tags include `kubejs:sample_fluids`.
