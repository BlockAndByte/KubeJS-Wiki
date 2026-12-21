---
title: Format a tick count with toString()
check_scope: Server log
topic_id: core.server.guide-clock-single
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-clock-single.example
section: Server scripts
related:
  - core.server.guide-clock-wrap
  - core.server.guide-clock-millis
  - core.server.guide-clock-format-short
  - core.server.guide-clock-precision
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Compare the labels for one tick and 40 ticks before using this formatter in a message.

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`span.toString()`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TickDuration Java class.
	const Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
	// Create a duration of 40 ticks.
	const span = Ticks.of(40)
	console.info('Format a duration as ticks (single) = ' + Ticks.of(1).toString())
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TickDuration Java class.
	const Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
	// Create a duration of 40 ticks.
	const span = Ticks.of(40)
	console.info('Format a duration as ticks (multiple) = ' + span.toString())
})
```

## What it does

The string representations are `1 ticks` and `40 ticks`, including the plural in the one-tick case.
