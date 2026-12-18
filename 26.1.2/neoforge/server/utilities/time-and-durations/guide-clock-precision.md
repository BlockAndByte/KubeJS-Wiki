---
title: Check whether a tick unit measures time or dates
check_scope: Server log
topic_id: core.server.guide-clock-precision
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-clock-precision.example
section: Server scripts
related:
  - core.server.guide-clock-single
  - core.server.guide-clock-format-short
  - core.server.guide-clock-between
  - core.server.guide-clock-parse-1m-5s
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the time and date flags on the unit itself. They describe the unit, not the length of the span.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TickDuration Java class.
	const Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
	// Store the of result in span.
	const span = Ticks.of(40)
	// Store the get result in unit.
	const unit = span.units.get(0)
	console.info('Inspect the tick unit (precision) = ' + unit.durationEstimated)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TickDuration Java class.
	const Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
	// Store the of result in span.
	const span = Ticks.of(40)
	// Store the get result in unit.
	const unit = span.units.get(0)
	console.info('Inspect the tick unit (date) = ' + unit.dateBased)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TickDuration Java class.
	const Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
	// Store the of result in span.
	const span = Ticks.of(40)
	// Store the get result in unit.
	const unit = span.units.get(0)
	console.info('Inspect the tick unit (clock) = ' + unit.timeBased)
})
```

## What it does

The tick unit reports that its duration is exact, it is not date-based and it is time-based. These flags describe the time API. A real server can still run slowly.
