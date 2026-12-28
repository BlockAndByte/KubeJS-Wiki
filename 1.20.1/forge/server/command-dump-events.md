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

Run only one of the three export examples at a time. They share the `export` message handler. Each request writes event descriptions to `local/kubejs/event_groups` and exports both unpacked folders and ZIP archives to `local/kubejs/exported_packs`.

## Syntax

`ServerEvents.highPriorityData(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.highPriorityData` fires. |

`event.addJson(id, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:tags/items/harvest'` | Resource identifier that determines where the JSON is written. |
| `data` | `{ replace: false, values: ['minecraft:apple'] }` | JSON contents of the resource. |

`event.addJson('kubejs:tags/items/harvest', { replace: false, values: ['minecraft:apple'] })` Export event descriptions.

## Example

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
	// Run a KubeJS command.
	let run = cmd => event.server.runCommandSilent('kjs ' + cmd)
	// Write event documentation.
	let dump = run('dump_internals events')
	// Export unpacked folders.
	let folders = run('export pack_folders')
	// Export archives.
	let files = run('export pack_zips')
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
