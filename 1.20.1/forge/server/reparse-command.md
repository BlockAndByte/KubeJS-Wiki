---
title: "Replace a parsed command"
topic_id: core.server.reparse-command
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reparse-command.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/reparse-command.js`

```javascript
// Pass the event filter and callback.
ServerEvents.command('time', event => {
	if (event.input !== 'time set day') return
	const result = event.parseResults
	const source = result.context.source
	const dispatcher = source.server.commands.dispatcher
	// Replace a parsed command.
	const replacement = dispatcher.parse('time set noon', source)
	const initial = event.exception
	event.setException(null)
	event.setParseResults(replacement)
	console.info(
		'CORE1201 parse ' +
			[
				result.reader.string,
				event.input,
				initial == null,
				event.exception == null
			].join('/') +
			' END'
	)
})
```

## What it does

A time command handler replaced the original parse results with a new parse using the same command source. The input changed from time set day to time set noon. The server clock confirmed 6000 ticks. The handler's exception was null. Wrapping a parsed time query in CommandEventJS preserved the server and the command name. A lazy success message on a server command source called its supplier once.
