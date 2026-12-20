---
title: "Run a native Java task on the recipe pool"
topic_id: core.server.parallel-java
kind: guide
folders:
  - server_scripts
examples:
  - core.server.parallel-java.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/parallel-java.js`

```javascript
// Run a native Java task on the recipe pool.
ServerEvents.loaded(event => {
	const API = Java.loadClass('dev.latvian.mods.kubejs.recipe.RecipesEventJS')
	const Calls = Java.loadClass('com.google.common.util.concurrent.Callables')
	const Task = Java.loadClass('java.util.concurrent.FutureTask')
	const job = new Task(Calls.returning('ok'))
	const before = job.isDone()
	API['runInParallel(java.lang.Runnable)'](job)
	const done = job.isDone()
	const answer = API['runInParallel(java.util.concurrent.Callable)'](
		Calls.returning('finished')
	)
	console.info(
		'native ' +
			[before, done, done ? job.get() : 'pending', answer].join('/')
	)
})
```

## What it does

Both overloads of `RecipesEventJS.runInParallel()` completed with native Java tasks. A FutureTask passed as a Runnable finished with ok. A Callable returned finished.

## Issues

Passing a JavaScript callback as the Runnable inside `ServerEvents.loaded` stalled the server until its watchdog shut it down. For JavaScript work use the asynchronous helper and check completion in a later tick.
