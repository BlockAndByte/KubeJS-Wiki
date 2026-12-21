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

`kubejs/server_scripts/supply-async.js`

## Syntax

`Utils.supplyAsync(callback)`

Return a value from the callback. Wait for `isDone()` on a later tick before calling `join()`.

## Example

```javascript
// Read a background result.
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

The future returned by `Utils.supplyAsync(() => 21 * 2)` yielded 42. The server tick handler waited for `isDone()` before reading the value with `join()`.
