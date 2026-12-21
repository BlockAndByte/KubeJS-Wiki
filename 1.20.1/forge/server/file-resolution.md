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

`kubejs/server_scripts/file-resolution.js`

## Syntax

`U.getFileFromPath(path)` resolves the supplied script path. This lookup does not execute the file.

## Example

```javascript
// Resolve a script file path.
ServerEvents.loaded(event => {
	// Load utility functions.
	const U = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	// Load a text buffer.
	const B = Java.loadClass('java.lang.StringBuilder')
	// Load the calendar class.
	const Calendar = Java.loadClass('java.util.Calendar')
	// Start the buffer with a prefix.
	const out = new B('tick ')
	// Read a calendar instance.
	const c = Calendar.getInstance()
	// Resolve a script file path.
	c.set(2022, 0, 1, 1, 5, 9)
	// Resolve a script file path.
	U.appendTimestamp(out, c)
	// Resolve a script file path.
	c.set(2022, 0, 1, 23, 42, 12)
	// Resolve a script file path.
	U.appendTimestamp(out, c)
	// Resolve the example file.
	const file = U.getFileFromPath('kubejs/server_scripts/probe.js')
	console.info(
		'format ' +
			[
				String(out),
				// Resolve a script file path.
				U.getMCID(null, 'oak_log'),
				// Resolve a script file path.
				U.getMCID(null, event.server.overworld().dimension),
				// Resolve a script file path.
				U.getMCID(null, null) == null
			].join('/')
	)
	console.info(
		'paths ' +
			[
				U.getFileFromPath('') == null,
				U.getFileFromPath(null) == null,
				String(file).endsWith('probe.js')
			].join('/')
	)
})
```

## What it does

`getFileFromPath('kubejs/server_scripts/probe.js')` on `dev.latvian.mods.kubejs.util.UtilsJS` returned a file ending in `probe.js`. Both an empty string and null returned null. Resolving a path alone does not verify that a file exists.
