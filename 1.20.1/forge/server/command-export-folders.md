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

The server listens for `export`. The matching sender must send the message to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/command-export-folders.js`

```javascript
// Export packs as folders.
ServerEvents.highPriorityData(event => {
	// Export packs as folders.
	event.addJson('kubejs:tags/items/harvest', {
		replace: false,
		values: ['minecraft:apple']
	})
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('export', event => {
	const run = cmd => event.server.runCommandSilent('kjs ' + cmd)
	const dump = run('dump_internals events')
	const folders = run('export pack_folders')
	const files = run('export pack_zips')
	console.info(
		'CORE1201 export ' + [dump > 0, folders > 0, files === folders].join('/') + ' END'
	)
	console.info(
		'CORE1201 tag ' + Item.of('minecraft:apple').hasTag('kubejs:harvest') + ' END'
	)
	event.player.sendData('finish')
})
```

## What it does

`/kjs export pack_folders` wrote four pack folders to `local/kubejs/exported_packs`. The generated item tag appeared in the high-priority virtual data pack.
