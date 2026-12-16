---
layout: wiki
title: "Convert one tick to milliseconds"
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
	console.info('Convert one tick to milliseconds = ' + unit.getDuration().toMillis())
})
```

## What it does

The tick unit’s nominal duration is 50 milliseconds.
