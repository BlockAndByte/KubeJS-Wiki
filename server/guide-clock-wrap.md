---
layout: wiki
title: "Convert a duration string to milliseconds"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TimeJS Java class.
	const Time = Java.loadClass('dev.latvian.mods.kubejs.util.TimeJS')
	console.info(
		'Convert a duration string to milliseconds = ' + Time.wrapDuration('2s').toMillis()
	)
})
```

## What it does

Wrapping `2s` produces a duration of 2,000 milliseconds.
