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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/tick-duration-units.js`

```javascript
// Read a tick duration.
ServerEvents.loaded(event => {
	const H = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	const instant = Java.loadClass('java.time.Instant').ofEpochMilli(1000)
	const ticks = H.getTemporalAmount('8t')
	const List = Java.loadClass('java.util.ArrayList')
	const units = new List(ticks.units)
	const u = units.get(0)
	console.info(
		'CORE1201 units ' +
			[
				units.size(),
				u.duration.toMillis(),
				u.isTimeBased(),
				u.isDateBased(),
				u.isDurationEstimated()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 arithmetic ' +
			[
				ticks.addTo(instant).toEpochMilli(),
				ticks.subtractFrom(instant).toEpochMilli(),
				// Read a tick duration.
				u.addTo(instant, 3).toEpochMilli(),
				// Read a tick duration.
				u.between(instant, instant.plusMillis(149))
			].join('/') +
			' END'
	)
	console.info('CORE1201 read ' + [ticks.ticks(), ticks.get(u)].join('/') + ' END')
})
```

## What it does

The Java helper `UtilsJS.getTemporalAmount("8t")` returned a tick duration. Copying its `units` into a Java `ArrayList` exposed one time-based unit lasting 50 milliseconds.

## Issues

For eight ticks, `ticks()` returned 8 but `get(unit)` returned 0. Use `ticks()` for the tick count.
