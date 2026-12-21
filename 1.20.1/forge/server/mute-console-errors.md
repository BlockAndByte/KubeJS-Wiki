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

`kubejs/server_scripts/mute-console-errors.js`

## Syntax

`custom.setMuted(true)` suppresses output from the custom console. The script turns it back on before logging again.

## Example

```javascript
// Mute a separate script console.
ServerEvents.loaded(event => {
	// Prepare a separate console.
	const custom = Java.createConsole('MutedAudit')
	// Load the exception type.
	const Problem = Java.loadClass('dev.latvian.mods.kubejs.recipe.RecipeExceptionJS')
	// Create a sample error.
	const cause = new Problem('reason')
	custom.setMuted(true)
	// Test muted logging.
	const a = custom.error('plain')
	// Mute a separate script console.
	const b = custom.error('cause', cause)
	// Mute a separate script console.
	const c = custom.error('short', cause, /probe/)
	// Mute a separate script console.
	const d = custom.errorf('format %s', 'oak')
	custom.setMuted(false)
	// Check visible output after unmuting.
	const line = custom.info('visible')
	console.info(
		'muted ' +
			[
				a == null,
				b == null,
				c == null,
				d == null,
				line.message,
				console.getMuted()
			].join('/')
	)
})
```

## What it does

A console created with Java.createConsole returned null for error and errorf while muted, including the forms that take an exception and a pattern. Calling setMuted(false) restored output on that console. The main console stayed unmuted.
