---
layout: wiki
title: "Allow walking on powder snow"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_snow with the settings below.
	event.create('kubejs:item_snow').canWalkOnPowderedSnow(true)
})
```

## What it does

The powder snow check returns `true` for this stack.
