---
title: Cancel a pending server task by ID
topic_id: core.server.scheduler-cancel-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.scheduler-cancel-id.example
section: Server scripts
related:
  - core.server.server-task-cancel
  - core.server.server-task-cancel-id
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click bricks with your main hand and check the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:bricks'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`queue.futureEvents.contains(task)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `task` | `task` | Scheduled task whose membership is being checked. |

`queue.clear(clear)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `clear` | `task.id` | Identifier of the scheduled task to cancel. |

Check `queue.futureEvents.contains(task)` before calling `queue.clear(task.id)`.

## Example

```javascript
// Run the example when a player right-clicks bricks.
// Match minecraft:bricks, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:bricks', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get the server scheduler.
	const queue = event.server.scheduledEvents
	// Create a delayed task to cancel.
	// Ticks, callback.
	const task = event.server.scheduleInTicks(200, () => {})
	console.info('RESULT taskowner.identity ' + [queue === task.scheduledEvents,queue === event.server.scheduledEvents].join('/'))
	console.info('RESULT taskowner.pending ' + queue.futureEvents.contains(task))
	queue.clear(task.id)
})
```

## What it does

The task belongs to the server queue and appears in its pending list before cancellation. Calling `clear(task.id)` prevents delivery. The pending entry may remain visible until the queue advances.
