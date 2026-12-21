---
title: Reset a private task queue
topic_id: core.server.scheduler-reset
kind: guide
folders:
  - server_scripts
examples:
  - core.server.scheduler-reset.example
section: Server scripts
related:
  - core.server.server-task-again
  - core.server.server-task-delay
  - core.server.run-code-on-a-tick-interval
  - core.server.server-task-time
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click blue glazed terracotta with your main hand and check the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:blue_glazed_terracotta'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

Call `q.clear()` only on this private queue. It removes every scheduled task.

## Example

```javascript
// Run the example when a player right-clicks blue glazed terracotta.
// Match minecraft:blue_glazed_terracotta, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:blue_glazed_terracotta', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Load the scheduler class.
	const Queue = Java.loadClass('dev.latvian.mods.kubejs.util.ScheduledEvents')
	// Load the task type.
	const Task = Java.loadClass('dev.latvian.mods.kubejs.util.ScheduledEvents$ScheduledEvent')
	// Keep the example separate from the server queue.
	const q = new Queue(() => new Task())
	// Track which tasks run.
	const calls = []
	q.tickAll(10)
	// Delay, use ticks, repeat, callback.
	q.schedule(3, true, false, () => calls.push('active'))
	q.tickAll(11)
	// Delay, use ticks, repeat, callback.
	q.schedule(2, true, false, () => calls.push('pending'))
	console.info('RESULT taskreset.before ' + q.events.size() + '/' + q.futureEvents.size())
	q.clear()
	console.info('RESULT taskreset.after ' + q.events.size() + '/' + q.futureEvents.size())
	// Delay, use ticks, repeat, callback.
	q.schedule(2, true, false, () => calls.push(q.currentTick))
	q.tickAll(50)
	q.tickAll(51)
	console.info('RESULT taskreset.early ' + calls.length)
	q.tickAll(52)
	q.tickAll(55)
	console.info('RESULT taskreset.fired ' + calls.join(','))
})
```

## What it does

Clearing this private queue removes both active and pending work. The next two-tick delay starts at tick 50 and fires at tick 52. Only clear queues you own.
