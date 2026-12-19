---
title: "Resolve a script file path"
topic_id: core.server.file-resolution
kind: guide
folders:
  - server_scripts
examples:
  - core.server.file-resolution.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/file-resolution.js`

```javascript
// Resolve a script file path.
ServerEvents.loaded(event => {
	const U = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	const B = Java.loadClass('java.lang.StringBuilder')
	const Calendar = Java.loadClass('java.util.Calendar')
	const out = new B('tick ')
	const c = Calendar.getInstance()
	// Resolve a script file path.
	c.set(2022, 0, 1, 1, 5, 9)
	// Resolve a script file path.
	U.appendTimestamp(out, c)
	// Resolve a script file path.
	c.set(2022, 0, 1, 23, 42, 12)
	// Resolve a script file path.
	U.appendTimestamp(out, c)
	const file = U.getFileFromPath('kubejs/server_scripts/probe.js')
	console.info(
		'CORE1201 format ' +
			[
				String(out),
				// Resolve a script file path.
				U.getMCID(null, 'oak_log'),
				// Resolve a script file path.
				U.getMCID(null, event.server.overworld().dimension),
				// Resolve a script file path.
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

`getFileFromPath('kubejs/server_scripts/probe.js')` on `dev.latvian.mods.kubejs.util.UtilsJS` returned a file ending in `probe.js`. Both an empty string and null returned null. Resolving a path alone does not verify that a file exists.
