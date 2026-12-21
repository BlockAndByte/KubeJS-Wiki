---
title: "Distinguish resource paths from file paths"
topic_id: core.server.path-overloads
kind: guide
folders:
  - server_scripts
examples:
  - core.server.path-overloads.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/path-overloads.js`

## Syntax

`H.getPath(value)` has distinct Java overloads. Select the string signature for an identifier path and the object signature for a file.

## Example

```javascript
// Distinguish resource paths from file paths.
ServerEvents.loaded(event => {
	// Load path helpers.
	const H = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	// Choose the object overload.
	const file = x => H['getPath(java.lang.Object)'](x)
	// Choose the string overload.
	const id = x => H['getPath(java.lang.String)'](x)
	// Resolve the example file.
	const path = file('kubejs/server_scripts/probe.js')
	console.info(
		'resource ' +
			[id('minecraft:tools/hoe'), id('stick'), id('')].join('/')
	)
	console.info(
		'file ' +
			[
				path.isAbsolute(),
				path.fileName.toString(),
				path.parent.fileName.toString(),
				file(path).equals(path),
				file('') == null
			].join('/')
	)
})
```

## What it does

In the Java `UtilsJS` helper, `getPath(java.lang.String)` extracted `tools/hoe` from `minecraft:tools/hoe` and returned `air` for an empty string. `getPath(java.lang.Object)` resolved a script file under the game directory, preserved an existing path and returned null for an empty string.
