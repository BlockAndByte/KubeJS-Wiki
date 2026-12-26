---
title: "Add a stage with a command"
topic_id: core.server.command-stage-add
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-stage-add.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. The test runs commands with the permissions of the command source.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('start')` once from a client tick handler. Wait for the server’s `see` message before sending `remove`.

`kubejs/server_scripts/command-stage-add.js`

Use one test player. The script clears all stages on the nearest player and adds a scoreboard tag. The nearest player can differ from the message sender.

## Syntax

`NetworkEvents.dataReceived(channel, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `channel` | `'start'` | The message name that the sender and receiver must share. |
| `callback` | `event => { … }` | Handles a message on the named channel. |

`p.stages.add(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'potter'` | Entry to add to the current collection. |

## Example

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('start', event => {
	// Read the sender.
	const p = event.player

	// Run a stage command.
	const run = cmd => event.server.runCommandSilent('kjs stages ' + cmd)
	// Grant the gardener stage.
	const add = run('add @p gardener')
	// Repeat the grant.
	const duplicate = run('add @p gardener')
	// List current stages.
	const list = run('list @p')
	console.info(
		'add ' + [add, duplicate, list, p.stages.has('gardener')].join('/')
	)
	p.sendData('see')
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('remove', event => {
	// Access the active server.
	const s = event.server
	// Read the sender again.
	const p = event.player
	// Remove gardener.
	const removed = s.runCommandSilent('kjs stages remove @p gardener')
	// Check the stage is gone.
	const first = !p.stages.has('gardener')
	p.addTag('sample_tag')
	p.stages.add('potter')
	// Clear all stages on the nearest player.
	const cleared = s.runCommandSilent('kjs stages clear @p')
	console.info(
		'clear ' +
			[
				removed,
				first,
				cleared,
				p.stages.has('potter'),
				p.getTags().contains('sample_tag')
			].join('/')
	)

	p.sendData('finish')
})
```

## What it does

`/kjs stages add @p gardener` granted gardener to the nearest player. The connected client saw the stage. Repeating the command still returned 1, so check membership to learn whether the player has it.
