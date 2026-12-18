---
title: Prevent cows from sprinting
topic_id: addon.entityjs.entityjs-sprint
kind: guide
addon_id: entityjs
folders:
  - startup_scripts
examples:
  - addon.entityjs.entityjs-sprint.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../startup/index.md)

Cancel a sprint request inside the EntityJS callback.

```javascript
// Apply the EntityJS change during startup
EntityJSEvents.modifyEntity(event => {
	// Prevent cows from sprinting
	event.modify('minecraft:cow', builder => {
		builder.onSprint(mob => {
			EntityJSUtils.callbackInfo.cancel()
		})
	})
})
```

## What it does

Inside the callback, `EntityJSUtils.callbackInfo.cancel()` stops the cow from starting that sprint. It leaves the sprint behavior of sheep unchanged.
