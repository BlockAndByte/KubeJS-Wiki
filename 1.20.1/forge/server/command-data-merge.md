---
title: "Merge persistent data with a command"
topic_id: core.server.command-data-merge
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-data-merge.example1
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/command-data-merge.js`

```javascript
// Merge persistent data with a command.
ServerEvents.loaded(event => {
	const s = event.server
	const l = s.overworld()
	const run = cmd => s.runCommandSilent(cmd)
	const merge = run('kubejs persistent_data server merge {garden:{apples:4},harvest:18}')
	const more = run('kjs persistent_data server merge {garden:{wheat:6}}')
	const garden = s.persistentData.getCompound('garden')
	console.info(
		'CORE1201 merge ' +
			[
				merge,
				more,
				garden.getInt('apples'),
				garden.getInt('wheat'),
				run('kjs persistent_data server get garden'),
				run('kjs persistent_data server get *')
			].join('/') +
			' END'
	)
	const area = run('kjs persistent_data dimension minecraft:overworld merge {harvest:32}')
	console.info(
		'CORE1201 scope ' +
			[
				area,
				l.persistentData.getInt('harvest'),
				s.persistentData.getInt('harvest')
			].join('/') +
			' END'
	)
	run('scoreboard objectives add orchard dummy')
	const write = run('kjs persistent_data server scoreboard export harvest Farmer orchard')
	const count = run('scoreboard players get Farmer orchard')
	run('scoreboard players set Farmer orchard 25')
	const read = run(
		'kjs persistent_data dimension minecraft:overworld scoreboard import harvest Farmer orchard'
	)
	console.info(
		'CORE1201 scores ' +
			[write, count, read, l.persistentData.getInt('harvest')].join('/') +
			' END'
	)
	run('scoreboard objectives remove orchard')
	const clear = run('kjs persistent_data server remove garden')
	run('kjs persistent_data dimension minecraft:overworld remove harvest')
	console.info(
		'CORE1201 clear ' +
			[
				clear,
				s.persistentData.contains('garden'),
				s.persistentData.getInt('harvest'),
				l.persistentData.contains('harvest')
			].join('/') +
			' END'
	)
	run('kjs persistent_data server remove harvest')
})
```

## What it does

`/kubejs persistent_data server merge {garden:{apples:4},harvest:18}` stored both keys. `/kjs persistent_data server merge {garden:{wheat:6}}` added wheat and preserved the apples. The `kjs` alias also accepted `get garden` and `get *` after `persistent_data server`.
