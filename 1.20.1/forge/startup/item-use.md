---
title: "Start using a custom item"
topic_id: core.startup.item-use
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-use.example1
---

Save this in `kubejs/startup_scripts/item-use.js`. Restart the server.

```javascript
// Select the item registry and supply a callback.
StartupEvents.registry('item', event => {
	// Register a wand that cannot stack.
	event.create('wand').unstackable()
		.useAnimation('bow').useDuration(stack => 32)
		// Accept the level, player and hand and allow use.
		.use((level,player,hand) => true)
})
```

## What it does

The wand entered the active use state with a 32-tick duration and the bow animation setting.
