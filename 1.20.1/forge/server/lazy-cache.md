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

`kubejs/server_scripts/lazy-cache.js`

## Syntax

`Lazy.of(supplier)` caches the first result until `forget()` invalidates it.

## Example

```javascript
// Refresh a cached value.
ServerEvents.loaded(event => {
	// Load the lazy helper.
	const Lazy = Java.loadClass('dev.latvian.mods.kubejs.util.Lazy')
	let counter = 0
	// Cache a counter increment.
	const cached = Lazy.of(() => ++counter)
	// Read the first value.
	const first = cached.get()
	// Repeat before invalidating.
	const second = cached.get()
	cached.forget()
	console.info(
		'cache ' +
			[first, second, cached.get(), cached.get()].map(Number).join('/')
	)
	let n = 0
	// Refresh a cached value.
	const timed = Lazy.of(() => ++n, 100)
	// The delay is in ticks. The function runs when the delay expires.
	event.server.scheduleInTicks(8, () => {
		console.info(
			'expired ' +
				[timed.get(), timed.get(), timed.get()].map(Number).join('/')
		)
	})
	// Load the compact map type.
	const MapType = Java.loadClass('dev.latvian.mods.kubejs.util.TinyMap')
	// Create the example map.
	const values = MapType.ofMap({ wood: 'oak', metal: 'iron' })
	let ambiguous = false
	try {
		new MapType(values)
	} catch (err) {
		ambiguous = String(err).includes('ambiguous')
	}
	console.info(
		'map ' +
			[
				MapType.ofMap({}).isEmpty(),
				values.isEmpty(),
				values.entries().length,
				ambiguous,
				values.entries()[0].key() != null
			].join('/')
	)
})
```

## What it does

Load dev.latvian.mods.kubejs.util.Lazy with Java.loadClass. Lazy.of with a supplier cached its result until forget() was called. For a supplier given a 100 millisecond expiry, three reads after expiry invoked the supplier three times. The ingredient platform service returned the same instance on consecutive reads. Calling `forget()` caused the next read to return a new instance.
