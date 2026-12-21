---
title: "Read a tick duration"
topic_id: core.server.tick-duration-units
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tick-duration-units.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/tick-duration-units.js`

## Syntax

`UtilsJS.getTemporalAmount(text)`

Pass `8t` as a string to get a duration of eight ticks. Inspect its unit to read how long one tick lasts.

## Example

```javascript
// Read a tick duration.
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
				// Read a tick duration.
				u.addTo(instant, 3).toEpochMilli(),
				// Read a tick duration.
				u.between(instant, instant.plusMillis(149))
			].join('/')
	)
	console.info('read ' + [ticks.ticks(), ticks.get(u)].join('/'))
})
```

## What it does

The Java helper `UtilsJS.getTemporalAmount("8t")` returned a tick duration. Copying its `units` into a Java `ArrayList` exposed one time-based unit lasting 50 milliseconds.

## Issues

> For eight ticks, `ticks()` returned 8 but `get(unit)` returned 0. Use `ticks()` for the tick count.
