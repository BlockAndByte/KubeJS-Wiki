---
title: "Read a background result"
topic_id: core.server.supply-async
kind: guide
folders:
  - server_scripts
examples:
  - core.server.supply-async.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/supply-async.js`

```javascript
// Read a background result.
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

The future returned by `Utils.supplyAsync(() => 21 * 2)` yielded 42. The server tick handler waited for `isDone()` before reading the value with `join()`.
