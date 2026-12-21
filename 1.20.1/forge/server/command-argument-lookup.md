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

`kubejs/server_scripts/command-argument-lookup.js`

## Syntax

`args.INTEGER.create(event)` creates a parser scoped to this registration event.

## Example

```javascript
// Choose a named command argument.
ServerEvents.commandRegistry(event => {
	// Access the named argument helpers.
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
		'lookup ' +
			[
				outcome(() => args.byName('brigadier:integer')),
				outcome(() => args.printAll())
			].join('/')
	)
	console.info(
		'named ' +
			[
				args.INTEGER.create(event).parse(
					new (Java.loadClass('com.mojang.brigadier.StringReader'))('27')
				),
				args.BOOLEAN.create(event).parse(
					new (Java.loadClass('com.mojang.brigadier.StringReader'))('true')
				)
			].join('/')
	)
})
```

## What it does

In `ServerEvents.commandRegistry`, use `event.arguments.INTEGER.create(event)` for an integer or `event.arguments.BOOLEAN.create(event)` for a boolean. The two parsers read `27` and `true` respectively.

## Issues

> `event.arguments.byName("brigadier:integer")` and `event.arguments.printAll()` both threw `NullPointerException` in this build. The lookup code tries to populate its cache before assigning it.
