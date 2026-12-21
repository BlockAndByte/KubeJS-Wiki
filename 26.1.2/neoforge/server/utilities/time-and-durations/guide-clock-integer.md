---
title: Read an integer tick count with intTicks()
check_scope: Server log
topic_id: core.server.guide-clock-integer
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-clock-integer.example
section: Server scripts
related:
  - core.server.guide-clock-count
  - core.server.guide-clock-temporal
  - core.server.util-time
  - core.server.guide-clock-subtract
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `intTicks()` when the receiving API needs an integer. Compare [ticks()](guide-clock-count.md).

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`span.intTicks()`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TickDuration Java class.
	const Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
	// Create a duration of 40 ticks.
	const span = Ticks.of(40)
	console.info('Read an integer tick count = ' + span.intTicks())
})
```

## What it does

The integer getter returns `40` for a duration of 40 ticks.
