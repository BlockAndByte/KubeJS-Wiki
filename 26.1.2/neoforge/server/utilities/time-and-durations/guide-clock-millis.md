---
title: Convert one tick to milliseconds
topic_id: core.server.guide-clock-millis
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-clock-millis.example
section: Server scripts
related:
  - core.server.guide-clock-add-unit
  - core.server.guide-clock-wrap
  - core.server.guide-clock-single
  - core.server.guide-clock-format-short
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`unit.duration.toMillis()`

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
	console.info('Convert one tick to milliseconds = ' + unit.duration.toMillis())
})
```

## What it does

The tick unit’s nominal duration is 50 milliseconds.
