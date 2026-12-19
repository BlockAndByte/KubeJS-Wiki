---
title: "Target saved data on one entity"
topic_id: core.server.command-entity-data
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-entity-data.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. The test runs commands with the permissions of the command source.

Load this server script before opening the test world.

The server listens for `start`. The matching sender must send the message to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/command-entity-data.js`

```javascript
// Pass the message channel and handler.
NetworkEvents.dataReceived('start', event => {
	const s = event.server
	const p = event.player

	const run = x => s.runCommandSilent('kjs persistent_data ' + x)
	const entity = p.level.createEntity('minecraft:armor_stand')
	// Pass the x, y and z coordinates.
	entity.setPosition(p.x + 1, p.y, p.z)
	entity.addTag('harvest_target')
	entity.spawn()
	const prefix = 'entity @e[tag=harvest_target] '
	const count = run(prefix + 'merge {fruit:3,grain:8}')
	const read = run(prefix + 'get fruit')
	const remove = run(prefix + 'remove fruit')
	console.info(
		'CORE1201 stand ' +
			[
				count,
				read,
				remove,
				entity.persistentData.contains('fruit'),
				entity.persistentData.getInt('grain'),
				p.persistentData.contains('grain')
			].join('/') +
			' END'
	)
	const wipe = run(prefix + 'remove *')
	console.info(
		'CORE1201 wipe ' + [wipe, entity.persistentData.isEmpty()].join('/') + ' END'
	)
	entity.discard()
	const worlds = run('dimension * merge {orchard:7}')
	const levels = s.getAllLevels()
	let n = 0
	levels.forEach(l => {
		if (l.persistentData.getInt('orchard') === 7) n++
	})
	const clear = run('dimension * remove orchard')
	console.info(
		'CORE1201 cross ' +
			[worlds, n, clear, p.level.persistentData.contains('orchard')].join('/') +
			' END'
	)
})
```

## What it does

`/kjs persistent_data entity @e[tag=harvest_target] merge {fruit:3,grain:8}` applied to the tagged armor stand in the test world. Removing `fruit` kept `grain` at 8. The player had no grain value. `remove *` cleared all saved keys on the selected stand. Choose the target carefully before using the wildcard.
