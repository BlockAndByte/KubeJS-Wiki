---
title: Count ticks between two instants with between
check_scope: Server log
topic_id: core.server.guide-clock-between
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-clock-between.example
section: Server scripts
related:
  - core.server.guide-clock-format-short
  - core.server.guide-clock-precision
  - core.server.guide-clock-parse-1m-5s
  - core.server.guide-clock-units
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Pass the earlier instant first. The example measures the gap from 5,000 to 6,000 milliseconds using the tick unit.

## Syntax

`unit.between(start, end)` counts whole tick units between two timestamps.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TickDuration Java class.
	const Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
	// Create a duration of 40 ticks.
	const span = Ticks.of(40)
	// Read the tick unit from the duration.
	const unit = span.units.get(0)
	// Load the Instant Java class.
	const Instant = Java.loadClass('java.time.Instant')
	// Start at 5,000 milliseconds after the Unix epoch.
	const origin = Instant.ofEpochMilli(5000)
	console.info(
		// Start (inclusive), end (exclusive).
		'Measure ticks between instants = ' + unit.between(origin, Instant.ofEpochMilli(6000))
	)
})
```

## What it does

There are 20 ticks between timestamps at 5,000 and 6,000 milliseconds.
