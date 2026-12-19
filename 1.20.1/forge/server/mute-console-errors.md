---
title: "Mute a separate script console"
topic_id: core.server.mute-console-errors
kind: guide
folders:
  - server_scripts
examples:
  - core.server.mute-console-errors.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/mute-console-errors.js`

```javascript
// Mute a separate script console.
ServerEvents.loaded(event => {
	const custom = Java.createConsole('MutedAudit')
	const Problem = Java.loadClass('dev.latvian.mods.kubejs.recipe.RecipeExceptionJS')
	const cause = new Problem('reason')
	custom.setMuted(true)
	const a = custom.error('plain')
	// Mute a separate script console.
	const b = custom.error('cause', cause)
	// Mute a separate script console.
	const c = custom.error('short', cause, /probe/)
	// Mute a separate script console.
	const d = custom.errorf('format %s', 'oak')
	custom.setMuted(false)
	const line = custom.info('visible')
	console.info(
		'CORE1201 muted ' +
			[
				a == null,
				b == null,
				c == null,
				d == null,
				line.message,
				console.getMuted()
			].join('/') +
			' END'
	)
})
```

## What it does

A console created with Java.createConsole returned null for error and errorf while muted, including the forms that take an exception and a pattern. Calling setMuted(false) restored output on that console. The main console stayed unmuted.
