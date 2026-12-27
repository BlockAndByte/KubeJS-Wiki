---
title: Create a command reply on demand
topic_id: core.server.guide-commands-lazy
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-commands-lazy.example
section: Server scripts
related:
  - core.server.guide-commands-node
  - core.server.guide-commands-effects
  - core.server.guide-collections-command-arguments
  - core.server.guide-collections-command-suggest
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

## Syntax

`event.respondLazily(supplier, broadcast)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `supplier` | `() => { … }` | Function that supplies the response when needed. |
| `broadcast` | `false` | Controls whether operators also receive the response. |

`ServerEvents.basicPublicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'garden_status'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Handles an invocation of the public command. |

`event.respondLazily(supplier, false)` takes a function returning the message. The second argument disables broadcast to operators.

## Example

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_status', event => {
	// Set the initial calls value.
	let calls = 0
	// Count how often the message is requested.
	// Message supplier, whether to notify administrators.
	event.respondLazily(() => {
		calls++
		return Text.of('Command received')
	}, false)
	console.info('Create a command reply on demand = ' + calls)
})
```

For bold gold text with italics turned off, replace `Text.of('Command received')` with `Text.of('Command received').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Supplies a callback that creates the reply text. The counter reached one for the tested invocation.
