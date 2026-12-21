---
title: Check duration strings with readDuration()
check_scope: Server log
topic_id: core.server.guide-clock-parse-1m-5s
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-clock-parse-1m-5s.example
section: Server scripts
related:
  - core.server.guide-clock-precision
  - core.server.guide-clock-between
  - core.server.guide-clock-units
  - core.server.guide-clock-count
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Check whether the text parses before using the result. Compare the valid duration with the invalid input below.

## Syntax

`Time.readDuration(text)` returns a parse result. Inspect `.success` before reading `.orThrow` when the text could be invalid.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TimeJS Java class.
	const Time = Java.loadClass('dev.latvian.mods.kubejs.util.TimeJS')
	console.info(
		'Parse duration strings (parse 1m 5s) = ' +
			Time.readDuration('1m 5s').orThrow.toMillis()
	)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the TimeJS Java class.
	const Time = Java.loadClass('dev.latvian.mods.kubejs.util.TimeJS')
	console.info('Parse duration strings (invalid) = ' + Time.readDuration('nonsense').success)
})
```

## What it does

The first call converts one minute and five seconds to 65,000 milliseconds. The second checks a failed parse without unwrapping it. Use `.success` before unwrapping unfamiliar input.

| Input | Milliseconds or success flag |
| --- | --- |
| `1t` | `50` |
| `20t` | `1000` |
| `1s` | `1000` |
| `1.5s` | `1500` |
| `500ms` | `500` |
| `2m` | `120000` |
| `1h` | `3600000` |
| `1m 5s` | `65000` |
| `1s 5t` | `1250` |
| `0s` | `0` |
| `2 ticks` | `false` |
| `1 second` | `false` |
| `1 minute` | `false` |
| `nonsense` | `false` |
