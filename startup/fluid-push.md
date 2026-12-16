---
layout: wiki
title: "Disable entity pushing"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_push with the settings below.
	event.create('kubejs:fluid_push').type(type => type.canPushEntity(false))
})
```

## What it does

The entity push check returns `false`.
