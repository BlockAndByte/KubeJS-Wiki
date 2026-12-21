---
title: Cancel a task during the same tick
topic_id: core.server.scheduler-order
kind: guide
folders:
  - server_scripts
examples:
  - core.server.scheduler-order.example
section: Server scripts
related:
  - core.server.server-task-cancel
  - core.server.server-task-cancel-id
  - core.server.server-task-repeat-ticks
  - core.server.server-task-repeat-time
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click cyan glazed terracotta with your main hand and check the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:cyan_glazed_terracotta'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`q.tickAll(100)`

## Example

```javascript
// Run the example when a player right-clicks cyan glazed terracotta.
// Match minecraft:cyan_glazed_terracotta, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:cyan_glazed_terracotta', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Load the scheduler class.
	const Queue = Java.loadClass('dev.latvian.mods.kubejs.util.ScheduledEvents')
	// Load the task type.
	const Task = Java.loadClass('dev.latvian.mods.kubejs.util.ScheduledEvents$ScheduledEvent')
	// Create a separate queue for this example.
	const q = new Queue(() => new Task())
	// Record callbacks in the order they run.
	const trace = []
	q.tickAll(100)
	// Delay, use ticks, repeat, callback.
	q.schedule(1, true, false, task => {
		trace.push('first' + q.currentTick)
		q.clear(second.id)
		// Delay, use ticks, repeat, callback.
		q.schedule(0, true, false, () => trace.push('nested' + q.currentTick))
	})
	// Keep the later task so the first can cancel it.
	// Delay, use ticks, repeat, callback.
	const second = q.schedule(1, true, false, () => trace.push('cancelled'))
	// Delay, use ticks, repeat, callback.
	q.schedule(1, true, true, task => {
		trace.push('loop' + q.currentTick)
		if (q.currentTick === 101) task.reschedule(3)
		else task.clear()
	})
	for (let tick = 101; tick <= 108; tick++) q.tickAll(tick)
	console.info('RESULT taskorder.trace ' + trace.join(','))
	console.info('RESULT taskorder.empty ' + (q.events.empty && q.futureEvents.empty))
})
```

## What it does

The log shows `first101,loop101,nested102,loop104`. The first callback cancels a later task due on the same tick. The nested zero-delay task waits one tick. The repeating task waits three ticks and then clears itself.
