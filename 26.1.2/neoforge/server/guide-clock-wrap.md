---
title: Convert a duration string to milliseconds
topic_id: core.server.guide-clock-wrap
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-clock-wrap.example
section: Server scripts
related:
  - core.server.guide-clock-add
  - core.server.guide-clock-add-unit
  - core.server.guide-clock-millis
  - core.server.guide-clock-single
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
