---
title: "Export packs as folders"
topic_id: core.server.command-export-folders
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-export-folders.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. The test runs commands with the permissions of the command source.

Load this server script before opening the test world.

After joining, send `Client.player.sendData('export')` once from a client tick handler.

`kubejs/server_scripts/command-export-folders.js`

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

`event.addJson('kubejs:tags/items/harvest', { replace: false, values: ['minecraft:apple'] })` Export packs as folders.

## Example

```javascript
// Export packs as folders.
ServerEvents.highPriorityData(event => {
	// Export packs as folders.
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

`/kjs export pack_folders` wrote four pack folders to `local/kubejs/exported_packs`. The generated item tag appeared in the high-priority virtual data pack. To supply a generated file, use `event.add()` with a JSON string and a `.json` path or `event.addJson()` with an object and a path without the suffix. Each produced a separate item tag. The server class filter blocked direct loading of the data event and pack classes. The resource manager returned distinct packs for high and low priority data. Each pack contained its own tag file. Both virtual packs provided `pack.mcmeta` as a root file. Asking for a parsed pack metadata section returned `null`. The high-priority data event exposed neither the backing virtual pack nor its addData, export or close methods.
