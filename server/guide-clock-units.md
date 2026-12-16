---
layout: wiki
title: "Read a duration in its own unit"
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
	console.info('Read a duration in its own unit (units) = ' + span.getUnits().size())
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TickDuration Java class.
	const Ticks = Java.loadClass('dev.latvian.mods.kubejs.util.TickDuration')
	// Store the of result in span.
	const span = Ticks.of(40)
	// Store the get result in unit.
	const unit = span.getUnits().get(0)
	console.info('Read a duration in its own unit (get) = ' + span.get(unit))
})
```

## What it does

The duration lists one unit. Passing that unit to `get` returns the original count of 40.
