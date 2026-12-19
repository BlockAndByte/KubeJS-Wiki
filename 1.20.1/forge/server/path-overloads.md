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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/path-overloads.js`

```javascript
// Distinguish resource paths from file paths.
ServerEvents.loaded(event => {
	const H = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	const file = x => H['getPath(java.lang.Object)'](x)
	const id = x => H['getPath(java.lang.String)'](x)
	const path = file('kubejs/server_scripts/probe.js')
	console.info(
		'CORE1201 resource ' +
			[id('minecraft:tools/hoe'), id('stick'), id('')].join('/') +
			' END'
	)
	console.info(
		'CORE1201 file ' +
			[
				path.isAbsolute(),
				path.fileName.toString(),
				path.parent.fileName.toString(),
				file(path).equals(path),
				file('') == null
			].join('/') +
			' END'
	)
})
```

## What it does

In the Java `UtilsJS` helper, `getPath(java.lang.String)` extracted `tools/hoe` from `minecraft:tools/hoe` and returned `air` for an empty string. `getPath(java.lang.Object)` resolved a script file under the game directory, preserved an existing path and returned null for an empty string.
