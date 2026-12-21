---
title: Use a zero-length duration
topic_id: core.server.guide-clock-zero
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-clock-zero.example
section: Server scripts
related:
  - core.server.util-time
  - core.server.guide-clock-subtract
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Ticks.ZERO.intTicks()`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TickDuration Java class.
	const Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
	// Create a duration of 40 ticks.
	const span = Ticks.of(40)
	console.info('Use a zero-length duration = ' + Ticks.ZERO.intTicks())
})
```

## What it does

Reads the shared zero duration as an integer. The result is `0`.
