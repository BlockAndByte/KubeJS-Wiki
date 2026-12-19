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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/tick-duration-arithmetic.js`

```javascript
// Add ticks to a timestamp.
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
				// Add ticks to a timestamp.
				u.addTo(instant, 3).toEpochMilli(),
				// Add ticks to a timestamp.
				u.between(instant, instant.plusMillis(149))
			].join('/') +
			' END'
	)
	console.info('CORE1201 read ' + [ticks.ticks(), ticks.get(u)].join('/') + ' END')
})
```

## What it does

For a Java `Instant` at 1,000 milliseconds, an eight-tick duration returned 1,400 milliseconds from `addTo` and 600 from `subtractFrom`. The unit counted two whole ticks across 149 milliseconds. This conversion uses fixed 50-millisecond intervals.
