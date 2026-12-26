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

`kubejs/server_scripts/reparse-command.js`

## Syntax

`dispatcher.parse(text, source)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'time set noon'` | Input string to parse. |
| `source` | `source` | Source text to parse. |

`dispatcher.parse(text, source)` parses replacement text as the original source. This changes `/time set day` to noon.

## Example

```javascript
// Pass the event filter and callback.
ServerEvents.command('time', event => {
	if (event.input !== 'time set day') return
	// Save the original parse.
	const result = event.parseResults
	// Preserve the command source.
	const source = result.context.source
	// Access the command dispatcher.
	const dispatcher = source.server.commands.dispatcher
	// Replace a parsed command.
	const replacement = dispatcher.parse('time set noon', source)
	// Check for a previous exception.
	const initial = event.exception
	// Clear the exception.
	event.setException(null)
	// Install the replacement parse.
	event.setParseResults(replacement)
	console.info(
		'parse ' +
			[
				result.reader.string,
				event.input,
				initial == null,
				event.exception == null
			].join('/')
	)
})
```

## What it does

A time command handler replaced the original parse results with a new parse using the same command source. The input changed from time set day to time set noon. The server clock confirmed 6000 ticks. The handler's exception was null. Wrapping a parsed time query in CommandEventJS preserved the server and the command name. A lazy success message on a server command source called its supplier once.
