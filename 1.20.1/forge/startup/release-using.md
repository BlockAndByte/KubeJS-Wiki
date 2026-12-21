---
title: "Handle an early release"
topic_id: core.startup.release-using
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.release-using.example1
---

Save this in `kubejs/startup_scripts/release-using.js`. Restart the server.

Run one example per registry ID. Other articles reuse this ID with different callbacks.

## Syntax

`.releaseUsing(callback)` receives the stack, level, user and ticks remaining. The final argument counts down.

## Example

```javascript
// Select the item registry and supply a callback.
StartupEvents.registry('item', event => {
	// Register a wand that cannot stack.
	event.create('wand').unstackable()
		.useAnimation('bow').useDuration(stack => 32)
		// Accept the level, player and hand and allow use.
		.use((level,player,hand) => true)
		// Receive the stack, level, user and remaining ticks and store the ticks under left.
		.releaseUsing((stack,level,user,left) => user.persistentData.putInt('left',left))
})
```

## What it does

The release hook received 13 when called with 13 ticks left. It stored that number on the user.
