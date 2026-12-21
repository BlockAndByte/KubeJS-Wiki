---
title: Read a duration using its own tick unit
check_scope: Server log
topic_id: core.server.guide-clock-units
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-clock-units.example
section: Server scripts
related:
  - core.server.guide-clock-between
  - core.server.guide-clock-parse-1m-5s
  - core.server.guide-clock-count
  - core.server.guide-clock-temporal
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Get the unit from the duration before passing it to `get`. For the tick count alone, use [ticks()](guide-clock-count.md).

## Syntax

`span.units.get(0)` selects the first unit. Pass it to `span.get(unit)` to read the count in that unit.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TickDuration Java class.
	const Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
	// Create a duration of 40 ticks.
	const span = Ticks.of(40)
	console.info('Read a duration in its own unit (units) = ' + span.units.size())
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TickDuration Java class.
	const Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
	// Create a duration of 40 ticks.
	const span = Ticks.of(40)
	// Read the tick unit from the duration.
	const unit = span.units.get(0)
	console.info('Read a duration in its own unit (get) = ' + span.get(unit))
})
```

## What it does

The duration lists one unit. Passing that unit to `get` returns the original count of 40.
