---
title: "Identify a mob spawner"
topic_id: core.server.spawn-source
kind: guide
folders:
  - server_scripts
examples:
  - core.server.spawn-source.example1
---

> Use an isolated test world. Keep these message handlers off public servers. The examples assume trusted players. The test runs commands with the permissions of the command source.

Load this server script before opening the test world.

The server listens for `spawner`, `end`. The matching sender must send these messages to trigger the callbacks.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/spawn-source.js`

```javascript
// Identify a mob spawner.
let active = false
let source
let seen = 0
// Pass the event filter and callback.
EntityEvents.checkSpawn('minecraft:pig', event => {
	if (!active) return
	seen++
	if (seen === 1) {
		console.info(
			'CORE1201 spawner ' +
				[
					String(event.type).toLowerCase(),
					event.spawner != null,
					event.spawner === source,
					event.block.id
				].join('/') +
				' END'
		)
	}
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('spawner', event => {
	const p = event.player

	const s = p.server
	const x = Math.floor(p.x) + 4
	const z = Math.floor(p.z)
	const y = Math.floor(p.y)
	s.runCommandSilent('time set day')
	s.runCommandSilent('setblock ' + x + ' ' + (y - 1) + ' ' + z + ' minecraft:grass_block')
	const cmd =
		'setblock ' +
		(x + 3) +
		' ' +
		y +
		' ' +
		z +
		' minecraft:spawner{Delay:10s,MinSpawnDelay:600s,MaxSpawnDelay:600s,SpawnCount:1s,SpawnData:{entity:{id:"minecraft:pig",Pos:[' +
		(x + 0.5) +
		'd,' +
		y +
		'd,' +
		(z + 0.5) +
		'd]}}}'
	const result = s.runCommandSilent(cmd)
	// Identify a mob spawner.
	source = p.level.getBlock(x + 3, y, z).entity.getSpawner()
	active = true
	console.info('CORE1201 ready ' + [result, source != null].join('/') + ' END')
})
// Pass the message channel and handler.
NetworkEvents.dataReceived('end', event => {
	active = false
	console.info('CORE1201 count ' + seen + ' END')
})
```

## What it does

When a pig spawned from a spawner, `event.type` identified a spawner spawn and `event.spawner` matched the source block entity's spawner. The block at `event.block` was air at the spawn position. Use the spawner property to identify the source. A manually constructed natural spawn check had no spawner and preserved its level and block height. This checks the event data only.
