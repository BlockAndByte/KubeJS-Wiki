---
title: "Schedule a task from a running callback"
topic_id: core.server.nested-delay
kind: guide
folders:
  - server_scripts
examples:
  - core.server.nested-delay.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/nested-delay.js`

## Syntax

`queue.schedule(delay, ofTicks, repeating, callback)`

Set both flags to `true` to repeat every two ticks. The nested task uses a tick delay of zero and runs just once. This example advances a separate queue manually.

## Example

```javascript
// Schedule a task from a running callback.
ServerEvents.loaded(event => {
	// Load the scheduler class.
	const S = Java.loadClass('dev.latvian.mods.kubejs.util.ScheduledEvents')
	// Load its task type.
	const Task = Java.loadClass('dev.latvian.mods.kubejs.util.ScheduledEvents$ScheduledEvent')
	// Create an isolated queue with a task factory.
	const q = new S(() => new Task())
	q.tickAll(100)
	// Record the order and tick of each call.
	const seen = []
	// Schedule a task from a running callback.
	const a = q.schedule(2, true, true, e => {
		seen.push('loop' + e.scheduledEvents.currentTick)
		if (seen.length === 1)
			// Schedule a task from a running callback.
			q.schedule(0, true, false, t =>
				seen.push('nested' + t.scheduledEvents.currentTick)
			)
		else e.clear()
	})
	// Schedule a task from a running callback.
	const b = q.schedule(Duration.ofMillis(20000), false, t => seen.push('late'))
	console.info(
		'timers ' +
			[
				a.ofTicks,
				a.repeating,
				a.timer,
				a.endTime,
				b.ofTicks,
				b.repeating,
				b.endTime - q.currentMillis,
				q.nextId.get() === b.id
			].join('/')
	)
	q.clear(b.id)
	q.tickAll(102)
	console.info(
		'first ' +
			[q.events.size(), q.futureEvents.size(), a.endTime, seen.join(',')].join('/')
	)
	q.tickAll(103)
	q.tickAll(104)
	q.tickAll(105)
	console.info(
		'final ' +
			[seen.join(','), q.events.size(), q.futureEvents.size()].join('/')
	)
})
```

## What it does

A task with zero delay added inside a tick callback ran on the next queue update. In the isolated scheduler, a repeating callback ran at ticks 102 and 104 and the nested task ran once at 103. The queues emptied after cancellation.
