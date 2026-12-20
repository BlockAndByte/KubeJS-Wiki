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

```javascript
// Log multiple messages.
ServerEvents.loaded(event => {
	const before = console.debugEnabled
	const line = console.getScriptLine()
	// Log multiple messages.
	console.log('first', 'second')
	// Log multiple messages.
	console.infof('%s %s', 'info', 'oak')
	// Log multiple messages.
	console.warnf('%s %s', 'warn', 'birch')
	console.group()
	const grouped = console.info('nested')
	console.groupEnd()
	const normal = console.info('normal')
	console.debugEnabled = false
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
