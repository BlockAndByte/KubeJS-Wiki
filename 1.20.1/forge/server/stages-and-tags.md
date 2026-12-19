---
title: "Remove a stage without losing other tags"
topic_id: core.server.stages-and-tags
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stages-and-tags.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players.

Load this server script before opening the test world.

The server listens for `prepare`, `finish`. The matching sender must send these messages to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/stages-and-tags.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('prepare', event => {
	const p = event.player

	const stages = p.stages
	p.addTag('vanilla_marker')
	stages.addNoUpdate('trial')
	console.info(
		'CORE1201 shared ' +
			[
				stages.has('vanilla_marker'),
				p.getTags().contains('trial'),
				stages.getAll().contains('vanilla_marker')
			].join('/') +
			' END'
	)
	p.sendData('check')
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('finish', event => {
	const p = event.player
	const stages = p.stages
	const removed = stages.removeNoUpdate('trial')
	stages.replace(['first'])
	const old = p.getTags().contains('vanilla_marker')
	p.addTag('another_marker')
	stages.clear()
	console.info(
		'CORE1201 destructive ' +
			[removed, old, p.getTags().contains('another_marker'), stages.has('first')].join(
				'/'
			) +
			' END'
	)
})
```

## What it does

Use `player.stages.remove('mining')` to remove one known stage by name. On the core-only installation, player stages use Minecraft's entity tags. A tag added through Minecraft appeared in the player's stage list and a stage added through KubeJS appeared among the entity tags.

## Issues

Both `player.stages.replace(...)` and `player.stages.clear()` removed unrelated Minecraft tags in the test. Avoid bulk changes when those tags need to survive.
