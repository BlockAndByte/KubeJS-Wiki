---
title: "Return an item after use"
topic_id: core.startup.finish-using
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.finish-using.example1
---

Save this in `kubejs/startup_scripts/finish-using.js`. Restart the server.

```javascript
// Select the item registry and supply a callback.
StartupEvents.registry('item', event => {
	// Register a wand that cannot stack.
	event.create('wand').unstackable()
		.useAnimation('bow').useDuration(stack => 32)
		// Accept the level, player and hand and allow use.
		.use((level,player,hand) => true)
		// Receive the stack, level and user and return a stick.
		.finishUsing((stack,level,user) => Item.of('minecraft:stick'))
})
```

## What it does

The finish hook returned a stick when the wand finished use.
