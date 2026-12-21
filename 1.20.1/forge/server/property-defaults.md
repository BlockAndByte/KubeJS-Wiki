---
title: "Read a configuration fallback"
topic_id: core.server.property-defaults
kind: guide
folders:
  - server_scripts
examples:
  - core.server.property-defaults.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/property-defaults.js`

## Syntax

`properties.get(key, fallback)` can populate a missing key. Run this on fresh configuration files if comparing defaults.

## Example

```javascript
// Read a configuration fallback.
ServerEvents.loaded(event => {
	// Load common settings.
	const C = Java.loadClass('dev.latvian.mods.kubejs.CommonProperties')
	// Load developer settings.
	const D = Java.loadClass('dev.latvian.mods.kubejs.DevProperties')
	// Compare successive defaults.
	const test = p => {
		// Read a configuration fallback.
		const str = (k, v) => p['get(java.lang.String,java.lang.String)'](k, v)
		// Read a configuration fallback.
		const flag = (k, v) => p['get(java.lang.String,boolean)'](k, v)
		return [
			// Read a configuration fallback.
			str('sampleWood', 'birch'),
			// Read a configuration fallback.
			str('sampleWood', 'oak'),
			// Read a configuration fallback.
			flag('sampleToggle', false),
			// Read a configuration fallback.
			flag('sampleToggle', true),
			// Read a configuration fallback.
			str('sampleCase', 'TRUE'),
			// Read a configuration fallback.
			flag('sampleCase', true)
		].join(',')
	}
	console.info('defaults ' + [test(C.get()), test(D.get())].join('/'))
})
```

## What it does

Both `CommonProperties` and `DevProperties` stored the first fallback for a missing key in memory. A later call with another fallback returned the original value. For example, the string stayed `birch` when the next request supplied `oak`. The Boolean overload read uppercase `TRUE` as false. Use lowercase `true` for enabled settings.
