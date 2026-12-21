---
title: "Find the log for a script folder"
topic_id: core.server.script-log-file
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.script-log-file.example1
  - core.server.script-log-file.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/script-log-file.js`

## Syntax

`kind.getLogFile()`

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`kind.getLogFile()`

## Examples

```javascript
// Prepare the startup bindings for this example.
const kind = console.scriptType
// Collect supported script types.
const list = new (Java.loadClass('java.util.ArrayList'))(kind.getValidTypes())
console.info(
	'folder ' +
		[
			kind.path.fileName.toString(),
			kind.getLogFile().fileName.toString(),
			kind.isStartup(),
			kind.isServer(),
			kind.isClient(),
			list.size(),
			kind.negate().test(kind)
		].join('/')
)
```

`kubejs/server_scripts/script-log-file.js`

```javascript
// Find the log for a script folder.
ServerEvents.loaded(event => {
	// Read this script context.
	const kind = console.scriptType
	// Compare its valid types.
	const list = new (Java.loadClass('java.util.ArrayList'))(kind.getValidTypes())
	console.info(
		'folder ' +
			[
				kind.path.fileName.toString(),
				kind.getLogFile().fileName.toString(),
				kind.isStartup(),
				kind.isServer(),
				kind.isClient(),
				list.size(),
				kind.negate().test(kind)
			].join('/')
	)
})
```

## What it does

`console.scriptType.getLogFile()` identified `startup.log`, `server.log` and `client.log` for `startup_scripts`, `server_scripts` and `client_scripts` respectively. Look under `logs/kubejs`. The `isStartup()`, `isServer()` and `isClient()` checks distinguished all three contexts.
