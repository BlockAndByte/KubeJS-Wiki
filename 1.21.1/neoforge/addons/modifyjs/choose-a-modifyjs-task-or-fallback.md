---
title: "Choose a ModifyJS task or fallback"
topic_id: addon.modifyjs.choose-a-modifyjs-task-or-fallback
kind: guide
addon_id: modifyjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.modifyjs.choose-a-modifyjs-task-or-fallback.example1
---

Requires [ModifyJS 1.1.0.3-neoforge](overview.md).

Save this in `kubejs/server_scripts/modifyjs_choose-a-modifyjs-task-or-fallback.js`. Restart Minecraft.

## Syntax

`TryCatchPipe.tryCatchBBV(condition, task, fallback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `condition` | `true` | Condition required for the action. |
| `task` | `() => { … }` | Handles the task callback. |
| `fallback` | `() => { … }` | Value used when the requested entry is missing. |

`tryCatchBBV(condition, task, fallback)` selects the task when the condition is true.

## Example

```javascript
// Choose an action as the server loads.
ServerEvents.loaded(event => {
	// Supply a condition, the task and the fallback.
	TryCatchPipe.tryCatchBBV(
		true,
		() => console.info('Task selected'),
		() => console.info('Fallback selected')
	)
})
```

## What it does

The true case ran only the task. A separate false case ran only the fallback.
