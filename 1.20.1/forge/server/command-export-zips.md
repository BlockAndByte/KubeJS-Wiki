---
title: "Export packs as ZIP files"
topic_id: core.server.command-export-zips
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-export-zips.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. The test runs commands with the permissions of the command source.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('export')` once from a client tick handler.

`kubejs/server_scripts/command-export-zips.js`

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

`event.addJson('kubejs:tags/items/harvest', { replace: false, values: ['minecraft:apple'] })` Export packs as ZIP files.

## Example

```javascript
// Export packs as ZIP files.
ServerEvents.highPriorityData(event => {
	// Export packs as ZIP files.
	event.addJson('kubejs:tags/items/harvest', {
		replace: false,
		values: ['minecraft:apple']
	})
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('export', event => {
	// Run a KubeJS command.
	const run = cmd => event.server.runCommandSilent('kjs ' + cmd)
	// Write event documentation.
	const dump = run('dump_internals events')
	// Export unpacked folders.
	const folders = run('export pack_folders')
	// Export archives.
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

`/kjs export pack_zips` produced four archives in `local/kubejs/exported_packs`. The files inside each archive matched the corresponding folder export, including the generated item tag.
