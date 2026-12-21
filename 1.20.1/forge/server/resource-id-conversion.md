---
title: "Convert a dimension to a resource ID"
topic_id: core.server.resource-id-conversion
kind: guide
folders:
  - server_scripts
examples:
  - core.server.resource-id-conversion.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/resource-id-conversion.js`

## Syntax

`U.getMCID(null, value)` converts the supplied resource key to an identifier.

## Example

```javascript
// Convert a dimension to a resource ID.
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
	// Convert a dimension to a resource ID.
	c.set(2022, 0, 1, 1, 5, 9)
	// Convert a dimension to a resource ID.
	U.appendTimestamp(out, c)
	// Convert a dimension to a resource ID.
	c.set(2022, 0, 1, 23, 42, 12)
	// Convert a dimension to a resource ID.
	U.appendTimestamp(out, c)
	// Resolve the example file.
	const file = U.getFileFromPath('kubejs/server_scripts/probe.js')
	console.info(
		'format ' +
			[
				String(out),
				// Convert a dimension to a resource ID.
				U.getMCID(null, 'oak_log'),
				// Convert a dimension to a resource ID.
				U.getMCID(null, event.server.overworld().dimension),
				// Convert a dimension to a resource ID.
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

`getMCID(null, event.server.overworld().dimension)` on `dev.latvian.mods.kubejs.util.UtilsJS` returned `minecraft:overworld`. A bare `oak_log` gained the `minecraft` namespace and a null input returned null.
