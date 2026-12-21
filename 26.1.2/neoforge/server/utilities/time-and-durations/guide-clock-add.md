---
title: Add a whole TickDuration to an instant
check_scope: Server log
topic_id: core.server.guide-clock-add
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-clock-add.example
section: Server scripts
related:
  - core.server.guide-clock-add-unit
  - core.server.guide-clock-wrap
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `span.addTo(origin)` when the duration already contains the number of ticks to add. Here the entire 40-tick span advances the clock by two seconds. Compare [adding a separate tick count](guide-clock-add-unit.md).

## Syntax

`span.addTo(origin)` advances the timestamp by every tick in the span.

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
	console.info('Add ticks to an instant = ' + span.addTo(origin).toEpochMilli())
})
```

## What it does

Adds 40 ticks to an instant at 5,000 milliseconds after the epoch. The result is 7,000 milliseconds.
