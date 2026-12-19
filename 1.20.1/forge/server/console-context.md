---
title: "Choose the console for the current script"
topic_id: core.server.console-context
kind: guide
folders:
  - server_scripts
examples:
  - core.server.console-context.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/console-context.js`

```javascript
// Choose the console for the current script.
ServerEvents.loaded(event => {
	const C = Java.loadClass('dev.latvian.mods.kubejs.util.ConsoleJS')
	const log = C['getCurrent(dev.latvian.mods.rhino.Context)'](null)
	console.info(
		'CORE1201 server ' +
			[log === C.STARTUP, log.scriptType.isStartup(), console === C.SERVER].join('/') +
			' END'
	)
})
```

## What it does

Use the built-in `console` for script logging. It matched the server console during `ServerEvents.loaded` and the client console during `ClientEvents.tick`.

## Issues

On this integrated run, explicitly calling the Rhino context overload of `ConsoleJS.getCurrent(null)` selected the startup console on the server thread and the server console during the client tick. A null context did not reliably identify the current script.
