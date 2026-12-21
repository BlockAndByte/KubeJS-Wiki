---
title: "Run work in the background"
topic_id: core.server.run-async
kind: guide
folders:
  - server_scripts
examples:
  - core.server.run-async.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/run-async.js`

## Syntax

`Utils.runAsync(callback)`

The returned future reports when the counter update finishes. Check completion on a later server tick.

## Example

```javascript
// Run work in the background.
let jobA = null
let jobB = null
let count = null
let immediate = 0
// Start the counter checks when the server loads.
ServerEvents.loaded(event => {
	// Use a counter that can be updated from another thread.
	const Counter = Java.loadClass('java.util.concurrent.atomic.AtomicInteger')
	count = new Counter(0)
	Utils.queueIO(() => count.incrementAndGet())
	immediate = count.get()
	jobA = Utils.runAsync(() => count.addAndGet(4))
	jobB = Utils.supplyAsync(() => 21 * 2)
})
// Read both jobs only after they finish.
ServerEvents.tick(event => {
	if (!jobA || !jobA.isDone() || !jobB.isDone()) return
	console.info(
		'tasks ' +
			[immediate, count.get(), Number(jobB.join()), jobA.isDone(), jobB.isDone()].join(
				'/'
			)
	)
	jobA = null
})
```

## What it does

The callback passed to `Utils.runAsync()` added four to an atomic counter. The tick handler checked `jobA.isDone()` before reading the result. Keep world changes on the server thread.

## Issues

> Calling `join()` on unfinished work inside the same loaded callback stalled the test server until its watchdog shut it down. Return from the callback and check completion on later ticks. The Java helper `RecipesEventJS.runInParallel(Runnable)` also stalled the server when given a JavaScript callback during `ServerEvents.loaded`.
