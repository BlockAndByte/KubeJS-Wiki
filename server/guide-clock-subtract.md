---
layout: wiki
title: "Subtract ticks from an instant"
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
	// Store the get result in unit.
	const unit = span.getUnits().get(0)
	// Load the Instant Java class.
	const Instant = Java.loadClass('java.time.Instant')
	// Store the of epoch milli result in origin.
	const origin = Instant.ofEpochMilli(5000)
	console.info('Subtract ticks from an instant = ' + span.subtractFrom(origin).toEpochMilli())
})
```

## What it does

Subtracts 40 ticks from an instant at 5,000 milliseconds. The resulting timestamp is 3,000 milliseconds.
