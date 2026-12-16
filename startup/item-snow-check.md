---
layout: wiki
title: "Check the stack for powder snow"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_snow_check with the settings below.
	event
		.create('kubejs:item_snow_check')
		.canWalkOnPowderedSnow((stack, entity) => stack.getCount() === 1)
})
```

## What it does

The callback checks the stack count. A one-item stack passed the powder snow check.
