---
title: "Refresh a cached value"
topic_id: core.server.lazy-cache
kind: guide
folders:
  - server_scripts
examples:
  - core.server.lazy-cache.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/lazy-cache.js`

```javascript
// Refresh a cached value.
ServerEvents.loaded(event => {
	const Lazy = Java.loadClass('dev.latvian.mods.kubejs.util.Lazy')
	let counter = 0
	const cached = Lazy.of(() => ++counter)
	const first = cached.get()
	const second = cached.get()
	cached.forget()
	console.info(
		'CORE1201 cache ' +
			[first, second, cached.get(), cached.get()].map(Number).join('/') +
			' END'
	)
	let n = 0
	// Refresh a cached value.
	const timed = Lazy.of(() => ++n, 100)
	// Pass the delay in ticks and callback.
	event.server.scheduleInTicks(8, () => {
		console.info(
			'CORE1201 expired ' +
				[timed.get(), timed.get(), timed.get()].map(Number).join('/') +
				' END'
		)
	})
	const MapType = Java.loadClass('dev.latvian.mods.kubejs.util.TinyMap')
	const values = MapType.ofMap({ wood: 'oak', metal: 'iron' })
	let ambiguous = false
	try {
		new MapType(values)
	} catch (err) {
		ambiguous = String(err).includes('ambiguous')
	}
	console.info(
		'CORE1201 map ' +
			[
				MapType.ofMap({}).isEmpty(),
				values.isEmpty(),
				values.entries().length,
				ambiguous,
				values.entries()[0].key() != null
			].join('/') +
			' END'
	)
})
```

## What it does

Load dev.latvian.mods.kubejs.util.Lazy with Java.loadClass. Lazy.of with a supplier cached its result until forget() was called. For a supplier given a 100 millisecond expiry, three reads after expiry invoked the supplier three times. The ingredient platform service returned the same instance on consecutive reads. Calling `forget()` caused the next read to return a new instance.
