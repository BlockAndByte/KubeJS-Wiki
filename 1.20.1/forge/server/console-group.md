---
title: "Group log messages"
topic_id: core.server.console-group
kind: guide
folders:
  - server_scripts
examples:
  - core.server.console-group.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/console-group.js`

## Syntax

`console.group()`

`console.groupEnd()`

`console.group()` indents subsequent entries until `console.groupEnd()`.

## Example

```javascript
// Group log messages.
ServerEvents.loaded(event => {
	// Save the current debug flag.
	const before = console.debugEnabled
	// Record the script line.
	const line = console.getScriptLine()
	// Group log messages.
	console.log('first', 'second')
	// Group log messages.
	console.infof('%s %s', 'info', 'oak')
	// Group log messages.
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
	// Group log messages.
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

Calling `console.group()` added two spaces of indentation to the next entry. Calling `console.groupEnd()` returned the following entry to zero indentation.
