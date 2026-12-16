---
layout: wiki
title: "Format a duration as ticks"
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
	console.info('Format a duration as ticks (single) = ' + Ticks.of(1).toString())
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TickDuration Java class.
	const Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
	// Store the of result in span.
	const span = Ticks.of(40)
	console.info('Format a duration as ticks (multiple) = ' + span.toString())
})
```

## What it does

The string representations are `1 ticks` and `40 ticks`, including the plural in the one-tick case.
