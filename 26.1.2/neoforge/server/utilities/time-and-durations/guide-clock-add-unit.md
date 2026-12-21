---
title: Add an explicit tick count with TemporalUnit
check_scope: Server log
topic_id: core.server.guide-clock-add-unit
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-clock-add-unit.example
section: Server scripts
related:
  - core.server.guide-clock-add
  - core.server.guide-clock-wrap
  - core.server.guide-clock-millis
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `unit.addTo(origin, 10)` to choose the count at the call site. The 40-tick span supplies only the unit. To add all 40 ticks, [use the duration itself](guide-clock-add.md).

## Syntax

`unit.addTo(origin, count)` advances the timestamp by the requested number of ticks. Only the unit comes from the 40-tick span.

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
	// Advance the starting timestamp by ten ticks.
	console.info('Advance an instant by a tick count = ' + unit.addTo(origin, 10).toEpochMilli())
})
```

## What it does

Advancing by ten ticks adds 500 milliseconds. The final timestamp is 5,500 milliseconds.
