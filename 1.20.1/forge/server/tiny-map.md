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

`kubejs/server_scripts/tiny-map.js`

## Syntax

`MapType.ofMap(object)` constructs a compact map from the supplied fields.

## Example

```javascript
// Create a TinyMap from an object.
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
	// Create a TinyMap from an object.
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

TinyMap.ofMap accepted an object with two properties and produced two entries. Passing an empty object produced an empty map. With the class loaded as `Tiny`, use `Tiny['(dev.latvian.mods.kubejs.util.TinyMap)']` to select the copy constructor. After replacing the original entry, the copy still contained oak. The constructor taking a `TinyMap$Entry[]` shared the original array and reflected the change to iron. The `java.util.Collection` form accepted a list of entries. Two entries with equal keys and values compared equal. Two maps compared equal when they shared the same underlying entry array. A separate map with the same contents compared unequal.

## Issues

> Passing an existing TinyMap to the Java constructor raised an ambiguous constructor error.
