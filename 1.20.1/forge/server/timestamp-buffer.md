---
title: "Append a clock time"
topic_id: core.server.timestamp-buffer
kind: guide
folders:
  - server_scripts
examples:
  - core.server.timestamp-buffer.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/timestamp-buffer.js`

```javascript
// Append a clock time.
ServerEvents.loaded(event => {
	const U = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	const B = Java.loadClass('java.lang.StringBuilder')
	const Calendar = Java.loadClass('java.util.Calendar')
	const out = new B('tick ')
	const c = Calendar.getInstance()
	// Append a clock time.
	c.set(2022, 0, 1, 1, 5, 9)
	// Append a clock time.
	U.appendTimestamp(out, c)
	// Append a clock time.
	c.set(2022, 0, 1, 23, 42, 12)
	// Append a clock time.
	U.appendTimestamp(out, c)
	const file = U.getFileFromPath('kubejs/server_scripts/probe.js')
	console.info(
		'CORE1201 format ' +
			[
				String(out),
				// Append a clock time.
				U.getMCID(null, 'oak_log'),
				// Append a clock time.
				U.getMCID(null, event.server.overworld().dimension),
				// Append a clock time.
				U.getMCID(null, null) == null
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 paths ' +
			[
				U.getFileFromPath('') == null,
				U.getFileFromPath(null) == null,
				String(file).endsWith('probe.js')
			].join('/') +
			' END'
	)
})
```

## What it does

`UtilsJS.appendTimestamp(buffer, calendar)` appended a zero-padded 24-hour time to a Java `StringBuilder`. Successive calls produced `01:05:0923:42:12` with no separator.
