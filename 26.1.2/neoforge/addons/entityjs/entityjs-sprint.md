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

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Cancel a sprint request inside the EntityJS callback.

## Syntax

`EntityJSUtils.callbackInfo.cancel()`

In `builder.onSprint`, call `EntityJSUtils.callbackInfo.cancel()` to cancel the current sprint attempt.

## Example

```javascript
// Apply the EntityJS change during startup
EntityJSEvents.modifyEntity(event => {
	// Prevent cows from sprinting
	// Select minecraft:cow and apply the changes in the callback.
	event.modify('minecraft:cow', builder => {
		builder.onSprint(mob => {
			EntityJSUtils.callbackInfo.cancel()
		})
	})
})
```

## What it does

Inside the callback, `EntityJSUtils.callbackInfo.cancel()` stops the cow from starting that sprint. It leaves the sprint behavior of sheep unchanged.
