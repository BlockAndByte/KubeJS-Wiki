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

The server listens for `export`. The matching sender must send the message to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/command-export-zips.js`

```javascript
// Export packs as ZIP files.
ServerEvents.highPriorityData(event => {
	// Export packs as ZIP files.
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

`/kjs export pack_zips` produced four archives in `local/kubejs/exported_packs`. The files inside each archive matched the corresponding folder export, including the generated item tag.
