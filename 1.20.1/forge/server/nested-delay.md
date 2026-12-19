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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/nested-delay.js`

```javascript
// Schedule a task from a running callback.
ServerEvents.loaded(event => {
	const S = Java.loadClass('dev.latvian.mods.kubejs.util.ScheduledEvents')
	const Task = Java.loadClass('dev.latvian.mods.kubejs.util.ScheduledEvents$ScheduledEvent')
	const q = new S(() => new Task())
	q.tickAll(100)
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
		'CORE1201 timers ' +
			[
				a.ofTicks,
				a.repeating,
				a.timer,
				a.endTime,
				b.ofTicks,
				b.repeating,
				b.endTime - q.currentMillis,
				q.nextId.get() === b.id
			].join('/') +
			' END'
	)
	q.clear(b.id)
	q.tickAll(102)
	console.info(
		'CORE1201 first ' +
			[q.events.size(), q.futureEvents.size(), a.endTime, seen.join(',')].join('/') +
			' END'
	)
	q.tickAll(103)
	q.tickAll(104)
	q.tickAll(105)
	console.info(
		'CORE1201 final ' +
			[seen.join(','), q.events.size(), q.futureEvents.size()].join('/') +
			' END'
	)
})
```

## What it does

A task with zero delay added inside a tick callback ran on the next queue update. In the isolated scheduler, a repeating callback ran at ticks 102 and 104 and the nested task ran once at 103. The queues emptied after cancellation.
