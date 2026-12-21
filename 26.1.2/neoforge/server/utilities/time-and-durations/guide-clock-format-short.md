---
title: Format milliseconds with msToString()
check_scope: Server log
topic_id: core.server.guide-clock-format-short
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-clock-format-short.example
section: Server scripts
related:
  - core.server.guide-clock-millis
  - core.server.guide-clock-single
  - core.server.guide-clock-precision
  - core.server.guide-clock-between
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Compare the labels for half a second and one and a half seconds in the server log.

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Time.msToString(500)`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TimeJS Java class.
	const Time = Java.loadClass('dev.latvian.mods.kubejs.util.TimeJS')
	console.info('Format elapsed milliseconds (format short) = ' + Time.msToString(500))
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TimeJS Java class.
	const Time = Java.loadClass('dev.latvian.mods.kubejs.util.TimeJS')
	console.info('Format elapsed milliseconds (format long) = ' + Time.msToString(1500))
})
```

## What it does

The formatter prints `500 ms` for 500 milliseconds and `1.500 s` for 1,500 milliseconds.
