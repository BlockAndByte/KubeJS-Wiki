---
title: "Export a saved number to a score"
topic_id: core.server.command-data-export
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-data-export.example1
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Load this server script before opening the test world.

`kubejs/server_scripts/command-data-export.js`

```javascript
// Export a saved number to a score.
ServerEvents.loaded(event => {
	const s = event.server
	const l = s.overworld()
	const run = cmd => s.runCommandSilent(cmd)
	const merge = run('kubejs persistent_data server merge {garden:{apples:4},harvest:18}')
	const more = run('kjs persistent_data server merge {garden:{wheat:6}}')
	const garden = s.persistentData.getCompound('garden')
	console.info(
		'merge ' +
			[
				merge,
				more,
				garden.getInt('apples'),
				garden.getInt('wheat'),
				run('kjs persistent_data server get garden'),
				run('kjs persistent_data server get *')
			].join('/')
	)
	const area = run('kjs persistent_data dimension minecraft:overworld merge {harvest:32}')
	console.info(
		'scope ' +
			[
				area,
				l.persistentData.getInt('harvest'),
				s.persistentData.getInt('harvest')
			].join('/')
	)
	run('scoreboard objectives add orchard dummy')
	const write = run('kjs persistent_data server scoreboard export harvest Farmer orchard')
	const count = run('scoreboard players get Farmer orchard')
	run('scoreboard players set Farmer orchard 25')
	const read = run(
		'kjs persistent_data dimension minecraft:overworld scoreboard import harvest Farmer orchard'
	)
	console.info(
		'scores ' +
			[write, count, read, l.persistentData.getInt('harvest')].join('/')
	)
	run('scoreboard objectives remove orchard')
	const clear = run('kjs persistent_data server remove garden')
	run('kjs persistent_data dimension minecraft:overworld remove harvest')
	console.info(
		'clear ' +
			[
				clear,
				s.persistentData.contains('garden'),
				s.persistentData.getInt('harvest'),
				l.persistentData.contains('harvest')
			].join('/')
	)
	run('kjs persistent_data server remove harvest')
})
```

## What it does

With a dummy objective named `orchard` and a server value of 18, `/kjs persistent_data server scoreboard export harvest Farmer orchard` set the Farmer score to 18.
