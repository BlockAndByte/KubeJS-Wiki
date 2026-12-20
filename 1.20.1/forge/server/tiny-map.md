---
title: "Create a TinyMap from an object"
topic_id: core.server.tiny-map
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tiny-map.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/tiny-map.js`

```javascript
// Create a TinyMap from an object.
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
	// Create a TinyMap from an object.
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

TinyMap.ofMap accepted an object with two properties and produced two entries. Passing an empty object produced an empty map. With the class loaded as `Tiny`, use `Tiny['(dev.latvian.mods.kubejs.util.TinyMap)']` to select the copy constructor. After replacing the original entry, the copy still contained oak. The constructor taking a `TinyMap$Entry[]` shared the original array and reflected the change to iron. The `java.util.Collection` form accepted a list of entries. Two entries with equal keys and values compared equal. Two maps compared equal when they shared the same underlying entry array. A separate map with the same contents compared unequal.

## Issues

Passing an existing TinyMap to the Java constructor raised an ambiguous constructor error.
