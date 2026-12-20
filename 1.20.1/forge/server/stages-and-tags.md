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

After joining, send `Client.player.sendData('prepare')` once from a client tick handler. Wait for `check` from the server before sending `finish`.

`kubejs/server_scripts/stages-and-tags.js`

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('prepare', event => {
	const p = event.player

	const stages = p.stages
	p.addTag('vanilla_marker')
	stages.addNoUpdate('trial')
	console.info(
		'shared ' +
			[
				stages.has('vanilla_marker'),
				p.getTags().contains('trial'),
				stages.getAll().contains('vanilla_marker')
			].join('/')
	)
	p.sendData('check')
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('finish', event => {
	const p = event.player
	const stages = p.stages
	const removed = stages.removeNoUpdate('trial')
	stages.replace(['first'])
	const old = p.getTags().contains('vanilla_marker')
	p.addTag('another_marker')
	stages.clear()
	console.info(
		'destructive ' +
			[removed, old, p.getTags().contains('another_marker'), stages.has('first')].join(
				'/'
			)
	)
})
```

## What it does

Use `player.stages.remove('mining')` to remove one known stage by name. On the core-only installation, player stages use Minecraft's entity tags. A tag added through Minecraft appeared in the player's stage list and a stage added through KubeJS appeared among the entity tags.

## Issues

Both `player.stages.replace(...)` and `player.stages.clear()` removed unrelated Minecraft tags in the test. Avoid bulk changes when those tags need to survive.
