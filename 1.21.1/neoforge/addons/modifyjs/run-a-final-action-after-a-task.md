---
title: "Run a final action after a task"
topic_id: addon.modifyjs.run-a-final-action-after-a-task
kind: guide
addon_id: modifyjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.modifyjs.run-a-final-action-after-a-task.example1
---

Requires [ModifyJS 1.1.0.3-neoforge](overview.md).

Save this in `kubejs/server_scripts/modifyjs_run-a-final-action-after-a-task.js`. Restart Minecraft.

## Syntax

`TryCatchPipe.pipeWithVoidAndFinally(task, onError, onFinish)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `task` | `() => { … }` | Handles the task callback. |
| `onError` | `error => { … }` | Handles the on error callback. |
| `onFinish` | `() => { … }` | Handles the on finish callback. |

`task.run()`

`pipeWithVoid(task, onError)` creates a task. `pipeWithVoidAndFinally(task, onError, onFinish)` adds a final action. Call `run()` to execute it.

## Example

```javascript
// Log when a task runs and when it finishes.
ServerEvents.loaded(event => {
	// Supply the task, its error handler and its final action.
	const task = TryCatchPipe.pipeWithVoidAndFinally(
		() => console.info('Task started'),
		error => console.error(error),
		() => console.info('Task finished')
	)
	task.run()
})
```

## What it does

With successful tasks, the two task callbacks ran in order and the final action ran last. The error handler stayed unused.
