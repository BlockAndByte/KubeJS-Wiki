---
layout: wiki
title: "Inspect the tick unit"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TickDuration Java class.
	const Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
	// Store the of result in span.
	const span = Ticks.of(40)
	// Store the get result in unit.
	const unit = span.getUnits().get(0)
	console.info('Inspect the tick unit (precision) = ' + unit.isDurationEstimated())
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TickDuration Java class.
	const Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
	// Store the of result in span.
	const span = Ticks.of(40)
	// Store the get result in unit.
	const unit = span.getUnits().get(0)
	console.info('Inspect the tick unit (date) = ' + unit.isDateBased())
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TickDuration Java class.
	const Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
	// Store the of result in span.
	const span = Ticks.of(40)
	// Store the get result in unit.
	const unit = span.getUnits().get(0)
	console.info('Inspect the tick unit (clock) = ' + unit.isTimeBased())
})
```

## What it does

The tick unit reports that its duration is exact, it is not date-based and it is time-based. These flags describe the time API. A real server can still run slowly.
