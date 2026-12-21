---
title: Read the tick count with ticks()
check_scope: Server log
topic_id: core.server.guide-clock-count
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-clock-count.example
section: Server scripts
related:
  - core.server.guide-clock-parse-1m-5s
  - core.server.guide-clock-units
  - core.server.guide-clock-temporal
  - core.server.guide-clock-integer
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the number of ticks stored in a duration. For an integer result, see [intTicks()](guide-clock-integer.md).

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`span.ticks()`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TickDuration Java class.
	const Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
	// Create a duration of 40 ticks.
	const span = Ticks.of(40)
	console.info('Read a duration in ticks = ' + span.ticks())
})
```

## What it does

Converts a duration created with `TickDuration.of(40)` back to its tick count of 40.
