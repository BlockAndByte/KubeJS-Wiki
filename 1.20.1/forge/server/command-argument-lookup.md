---
title: "Choose a named command argument"
topic_id: core.server.command-argument-lookup
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-argument-lookup.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/command-argument-lookup.js`

```javascript
// Choose a named command argument.
ServerEvents.commandRegistry(event => {
	const args = event.arguments
	function outcome(fn) {
		try {
			fn()
			return 'ok'
		} catch (err) {
			return String(err).indexOf('NullPointerException') >= 0
				? 'null-cache'
				: String(err)
		}
	}
	console.info(
		'CORE1201 lookup ' +
			[
				outcome(() => args.byName('brigadier:integer')),
				outcome(() => args.printAll())
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 named ' +
			[
				args.INTEGER.create(event).parse(
					new (Java.loadClass('com.mojang.brigadier.StringReader'))('27')
				),
				args.BOOLEAN.create(event).parse(
					new (Java.loadClass('com.mojang.brigadier.StringReader'))('true')
				)
			].join('/') +
			' END'
	)
})
```

## What it does

In `ServerEvents.commandRegistry`, use `event.arguments.INTEGER.create(event)` for an integer or `event.arguments.BOOLEAN.create(event)` for a boolean. The two parsers read `27` and `true` respectively.

## Issues

`event.arguments.byName("brigadier:integer")` and `event.arguments.printAll()` both threw `NullPointerException` in this build. The lookup code tries to populate its cache before assigning it.
