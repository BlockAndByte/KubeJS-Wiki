---
title: "Log multiple messages"
topic_id: core.server.console-log
kind: guide
folders:
  - server_scripts
examples:
  - core.server.console-log.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/console-log.js`

## Syntax

`console.log(first, second)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `first` | `'first'` | One of the values written to the log. |
| `second` | `'second'` | One of the values written to the log. |

`console.log(first, second)` writes each argument separately in this build.

## Example

```javascript
// Log multiple messages.
ServerEvents.loaded(event => {
	// Save the current debug flag.
	const before = console.debugEnabled
	// Record the script line.
	const line = console.getScriptLine()
	// Log multiple messages.
	console.log('first', 'second')
	// Log multiple messages.
	console.infof('%s %s', 'info', 'oak')
	// Log multiple messages.
	console.warnf('%s %s', 'warn', 'birch')
	console.group()
	// Read an indented entry.
	const grouped = console.info('nested')
	console.groupEnd()
	// Compare normal indentation.
	const normal = console.info('normal')
	console.debugEnabled = false
	// Check the disabled debug result.
	const off = console.debug('not logged')
	console.debugEnabled = true
	// Log multiple messages.
	const on = console.debugf('value %s', 'spruce')
	console.debugEnabled = before
	console.info(
		'group ' +
			grouped.group.length() +
			'/' +
			normal.group.length() +
			'/' +
			line
	)
	console.info(
		'debug ' +
			(off == null) +
			'/' +
			on.message +
			'/' +
			(console.debugEnabled === before)
	)
})
```

## What it does

Calling `console.log('first', 'second')` sent two separate messages. The first argument appeared before the second.
