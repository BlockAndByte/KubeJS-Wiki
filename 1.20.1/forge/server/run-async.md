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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/run-async.js`

```javascript
// Run work in the background.
let jobA = null
let jobB = null
let count = null
let immediate = 0
ServerEvents.loaded(event => {
	const Counter = Java.loadClass('java.util.concurrent.atomic.AtomicInteger')
	count = new Counter(0)
	Utils.queueIO(() => count.incrementAndGet())
	immediate = count.get()
	jobA = Utils.runAsync(() => count.addAndGet(4))
	jobB = Utils.supplyAsync(() => 21 * 2)
})
ServerEvents.tick(event => {
	if (!jobA || !jobA.isDone() || !jobB.isDone()) return
	console.info(
		'CORE1201 tasks ' +
			[immediate, count.get(), Number(jobB.join()), jobA.isDone(), jobB.isDone()].join(
				'/'
			) +
			' END'
	)
	jobA = null
})
```

## What it does

The callback passed to `Utils.runAsync()` added four to an atomic counter. The tick handler checked `jobA.isDone()` before reading the result. Keep world changes on the server thread.

## Issues

Calling `join()` on unfinished work inside the same loaded callback stalled the test server until its watchdog shut it down. Return from the callback and check completion on later ticks. The Java helper `RecipesEventJS.runInParallel(Runnable)` also stalled the server when given a JavaScript callback during `ServerEvents.loaded`.
