---
layout: wiki
title: "Choose a map color from block state"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_dynamic_map with the settings below.
	event.create('kubejs:block_dynamic_map').dynamicMapColor(state => 'grass')
})
```

## What it does

The function receives the state and always returns the grass color. The registered default state reports `8368696`.
