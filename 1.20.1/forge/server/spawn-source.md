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

After joining, send `Client.player.sendData('spawner')` once from a client tick handler. Use the same method for `end`, allowing each step to finish.

`kubejs/server_scripts/spawn-source.js`

## Syntax

`EntityEvents.checkSpawn(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:pig'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.checkSpawn` fires. |

`s.runCommandSilent(command)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'time set day'` | Command to run. |

## Example

```javascript
// Identify a mob spawner.
let active = false
let source
let seen = 0
// The first argument selects the entity type. The function handles matching events.
EntityEvents.checkSpawn('minecraft:pig', event => {
	if (!active) return
	seen++
	if (seen === 1) {
		console.info(
			'spawner ' +
				[
					String(event.type).toLowerCase(),
					event.spawner != null,
					event.spawner === source,
					event.block.id
				].join('/')
		)
	}
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('spawner', event => {
	// Identify the sender.
	const p = event.player

	// Use the current server.
	const s = p.server
	// Choose the X offset.
	const x = Math.floor(p.x) + 4
	// Align with the player on Z.
	const z = Math.floor(p.z)
	// Select the player’s block height.
	const y = Math.floor(p.y)
	s.runCommandSilent('time set day')
	s.runCommandSilent('setblock ' + x + ' ' + (y - 1) + ' ' + z + ' minecraft:grass_block')
	// Build the spawner placement command.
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
	// Check the command result.
	const result = s.runCommandSilent(cmd)
	// Identify a mob spawner.
	source = p.level.getBlock(x + 3, y, z).entity.getSpawner()
	active = true
	console.info('ready ' + [result, source != null].join('/'))
})
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('end', event => {
	active = false
	console.info('count ' + seen)
})
```

## What it does

When a pig spawned from a spawner, `event.type` identified a spawner spawn and `event.spawner` matched the source block entity's spawner. The block at `event.block` was air at the spawn position. Use the spawner property to identify the source. A manually constructed natural spawn check had no spawner and preserved its level and block height. This checks the event data only.
