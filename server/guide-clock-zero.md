---
layout: wiki
title: "Use a zero-length duration"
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
	console.info('Use a zero-length duration = ' + Ticks.ZERO.intTicks())
})
```

## What it does

Reads the shared zero duration as an integer. The result is `0`.
