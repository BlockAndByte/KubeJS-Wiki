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

The server listens for `start`, `remove`. The matching sender must send these messages to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/command-stage-add.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('start', event => {
	const p = event.player

	const run = cmd => event.server.runCommandSilent('kjs stages ' + cmd)
	const add = run('add @p gardener')
	const duplicate = run('add @p gardener')
	const list = run('list @p')
	console.info(
		'CORE1201 add ' + [add, duplicate, list, p.stages.has('gardener')].join('/') + ' END'
	)
	p.sendData('see')
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('remove', event => {
	const s = event.server
	const p = event.player
	const removed = s.runCommandSilent('kjs stages remove @p gardener')
	const first = !p.stages.has('gardener')
	p.addTag('sample_tag')
	p.stages.add('potter')
	const cleared = s.runCommandSilent('kjs stages clear @p')
	console.info(
		'CORE1201 clear ' +
			[
				removed,
				first,
				cleared,
				p.stages.has('potter'),
				p.getTags().contains('sample_tag')
			].join('/') +
			' END'
	)

	p.sendData('finish')
})
```

## What it does

`/kjs stages add @p gardener` granted gardener to the nearest player. The connected client saw the stage. Repeating the command still returned 1, so check membership to learn whether the player has it.
