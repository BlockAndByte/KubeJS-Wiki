---
title: "Export event descriptions"
topic_id: core.server.command-dump-events
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-dump-events.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. The test runs commands with the permissions of the command source.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('export')` once from a client tick handler.

`kubejs/server_scripts/command-dump-events.js`

```javascript
// Export event descriptions.
ServerEvents.highPriorityData(event => {
	// Export event descriptions.
	event.addJson('kubejs:tags/items/harvest', {
		replace: false,
		values: ['minecraft:apple']
	})
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('export', event => {
	const run = cmd => event.server.runCommandSilent('kjs ' + cmd)
	const dump = run('dump_internals events')
	const folders = run('export pack_folders')
	const files = run('export pack_zips')
	console.info(
		'export ' + [dump > 0, folders > 0, files === folders].join('/')
	)
	console.info(
		'tag ' + Item.of('minecraft:apple').hasTag('kubejs:harvest')
	)
	event.player.sendData('finish')
})
```

## What it does

`/kjs dump_internals events` created a Markdown file for each of the 85 core events under `local/kubejs/event_groups`. A generated event description alone does not establish that the event fires.
