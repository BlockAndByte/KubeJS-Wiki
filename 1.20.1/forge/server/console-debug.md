---
title: "Control debug output"
topic_id: core.server.console-debug
kind: guide
folders:
  - server_scripts
examples:
  - core.server.console-debug.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/console-debug.js`

## Syntax

`console.debugEnabled` controls debug output. Save the previous setting before changing it.

## Example

```javascript
// Control debug output.
ServerEvents.loaded(event => {
	// Save the current debug flag.
	const before = console.debugEnabled
	// Record the script line.
	const line = console.getScriptLine()
	// Control debug output.
	console.log('first', 'second')
	// Control debug output.
	console.infof('%s %s', 'info', 'oak')
	// Control debug output.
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
	// Control debug output.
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

When `console.debugEnabled` was false, `console.debug` returned null. After enabling it, `console.debugf` returned a formatted log entry. Save the previous setting and restore it when finished. Calling `Platform.breakpoint()` with two strings wrote both to the log, separated by a comma and a space.
