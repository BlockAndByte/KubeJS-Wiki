---
layout: wiki
title: "Check the stack for piglin neutrality"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_piglin_check with the settings below.
	event
		.create('kubejs:item_piglin_check')
		.makesPiglinsNeutral((stack, entity) => stack.getCount() === 1)
})
```

## What it does

The callback checks the stack count. The piglin neutrality check accepted a one-item stack.
