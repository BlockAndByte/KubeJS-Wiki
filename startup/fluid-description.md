---
layout: wiki
title: "Choose a fluid translation key"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_description with the settings below.
	event
		.create('kubejs:fluid_description')
		.type(type => type.descriptionId('block.minecraft.water'))
})
```

## What it does

The fluid type returns `block.minecraft.water` as its translation key.
