---
title: "Clear player stages with a command"
topic_id: core.server.command-stage-clear
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-stage-clear.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. The test runs commands with the permissions of the command source.

Load this server script before opening the test world.

The server listens for `start`, `remove`. The matching sender must send these messages to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/command-stage-clear.js`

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

`/kjs stages clear @p` cleared the nearest player’s stages. The client confirmed the stage was gone.

## Issues

The default stage store shares Minecraft entity tags. Clearing stages also removed an ordinary player tag named `sample_tag`. Use `/kjs stages remove @p gardener` when you only want to remove gardener.
