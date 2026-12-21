---
title: "Add ticks to a timestamp"
topic_id: core.server.tick-duration-arithmetic
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tick-duration-arithmetic.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/tick-duration-arithmetic.js`

## Syntax

`ticks.addTo(instant)`

Add the duration to a Java instant. Use `subtractFrom(instant)` to move backward instead.

## Example

```javascript
// Add ticks to a timestamp.
ServerEvents.loaded(event => {
	// Access the duration parser.
	const H = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	// Start one second after the Unix epoch.
	const instant = Java.loadClass('java.time.Instant').ofEpochMilli(1000)
	// Parse eight ticks.
	const ticks = H.getTemporalAmount('8t')
	// Load the Java list class.
	const List = Java.loadClass('java.util.ArrayList')
	// Copy the units into an indexed list.
	const units = new List(ticks.units)
	// Select the tick unit.
	const u = units.get(0)
	console.info(
		'units ' +
			[
				units.size(),
				u.duration.toMillis(),
				u.isTimeBased(),
				u.isDateBased(),
				u.isDurationEstimated()
			].join('/')
	)
	console.info(
		'arithmetic ' +
			[
				ticks.addTo(instant).toEpochMilli(),
				ticks.subtractFrom(instant).toEpochMilli(),
				// Add ticks to a timestamp.
				u.addTo(instant, 3).toEpochMilli(),
				// Add ticks to a timestamp.
				u.between(instant, instant.plusMillis(149))
			].join('/')
	)
	console.info('read ' + [ticks.ticks(), ticks.get(u)].join('/'))
})
```

## What it does

For a Java `Instant` at 1,000 milliseconds, an eight-tick duration returned 1,400 milliseconds from `addTo` and 600 from `subtractFrom`. The unit counted two whole ticks across 149 milliseconds. This conversion uses fixed 50-millisecond intervals.
