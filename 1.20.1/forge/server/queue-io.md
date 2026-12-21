---
title: "Run a queued I/O callback"
topic_id: core.server.queue-io
kind: guide
folders:
  - server_scripts
examples:
  - core.server.queue-io.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/queue-io.js`

## Syntax

`Utils.queueIO(callback)`

Compare the counter immediately after the callback with its starting value. The other two jobs are submitted afterward.

## Example

```javascript
// Run a queued I/O callback.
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
```

## What it does

The callback passed to `Utils.queueIO()` incremented a counter before the following statement read it. This build calls the supplied function synchronously.
