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

After joining, send `Client.player.sendData('start')` once from a client tick handler.

`kubejs/server_scripts/command-entity-data.js`

The wildcard commands remove all persistent keys from entities tagged `harvest_target` and overwrite then remove `orchard` in every loaded dimension. Use a fresh world.

## Syntax

`NetworkEvents.dataReceived(channel, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `channel` | `'start'` | The message name that the sender and receiver must share. |
| `callback` | `event => { … }` | Handles a message on the named channel. |

`p.level.createEntity(entityType)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entityType` | `'minecraft:armor_stand'` | Entity type to create. |

## Example

```javascript
// The channel selects which messages reach this function.
NetworkEvents.dataReceived('start', event => {
	// Read the active server.
	const s = event.server
	// Locate the sender.
	const p = event.player

	// Run a persistent data subcommand.
	const run = x => s.runCommandSilent('kjs persistent_data ' + x)
	// Prepare the test armor stand.
	const entity = p.level.createEntity('minecraft:armor_stand')
	// Move to the given X, Y and Z coordinates. Y sets the height.
	entity.setPosition(p.x + 1, p.y, p.z)
	entity.addTag('harvest_target')
	entity.spawn()
	// Select entities with the test tag.
	const prefix = 'entity @e[tag=harvest_target] '
	// Merge both values.
	const count = run(prefix + 'merge {fruit:3,grain:8}')
	// Read the fruit value.
	const read = run(prefix + 'get fruit')
	// Remove just fruit.
	const remove = run(prefix + 'remove fruit')
	console.info(
		'stand ' +
			[
				count,
				read,
				remove,
				entity.persistentData.contains('fruit'),
				entity.persistentData.getInt('grain'),
				p.persistentData.contains('grain')
			].join('/')
	)
	// Remove every key from matched entities.
	const wipe = run(prefix + 'remove *')
	console.info(
		'wipe ' + [wipe, entity.persistentData.isEmpty()].join('/')
	)
	entity.discard()
	// Set orchard in all dimensions.
	const worlds = run('dimension * merge {orchard:7}')
	// Get the loaded levels.
	const levels = s.getAllLevels()
	let n = 0
	levels.forEach(l => {
		if (l.persistentData.getInt('orchard') === 7) n++
	})
	// Remove orchard from every dimension.
	const clear = run('dimension * remove orchard')
	console.info(
		'cross ' +
			[worlds, n, clear, p.level.persistentData.contains('orchard')].join('/')
	)
})
```

## What it does

`/kjs persistent_data entity @e[tag=harvest_target] merge {fruit:3,grain:8}` applied to the tagged armor stand in the test world. Removing `fruit` kept `grain` at 8. The player had no grain value. `remove *` cleared all saved keys on the selected stand. Choose the target carefully before using the wildcard.
