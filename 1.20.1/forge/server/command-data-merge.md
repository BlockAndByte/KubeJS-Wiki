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

`kubejs/server_scripts/command-data-merge.js`

Use a fresh world. The example writes and removes `garden` and `harvest` data and creates the `orchard` objective for the score holder `Farmer`.

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`s.runCommandSilent(cmd)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `cmd` | `cmd` | Command to run without normal feedback. |

Runs when the server finishes loading.

## Example

```javascript
// Merge persistent data with a command.
ServerEvents.loaded(event => {
	// Get the running server.
	let s = event.server
	// Select the Overworld.
	let l = s.overworld()
	// Run a command without chat output.
	let run = cmd => s.runCommandSilent(cmd)
	// Write server data.
	let merge = run('kubejs persistent_data server merge {garden:{apples:4},harvest:18}')
	// Merge the wheat value.
	let more = run('kjs persistent_data server merge {garden:{wheat:6}}')
	// Read the garden compound.
	let garden = s.persistentData.getCompound('garden')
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
	// Set a dimension-specific value.
	let area = run('kjs persistent_data dimension minecraft:overworld merge {harvest:32}')
	console.info(
		'scope ' +
			[
				area,
				l.persistentData.getInt('harvest'),
				s.persistentData.getInt('harvest')
			].join('/')
	)
	run('scoreboard objectives add orchard dummy')
	// Export the server value to a score.
	let write = run('kjs persistent_data server scoreboard export harvest Farmer orchard')
	// Read the resulting score.
	let count = run('scoreboard players get Farmer orchard')
	run('scoreboard players set Farmer orchard 25')
	// Import the new score.
	let read = run(
		'kjs persistent_data dimension minecraft:overworld scoreboard import harvest Farmer orchard'
	)
	console.info(
		'scores ' +
			[write, count, read, l.persistentData.getInt('harvest')].join('/')
	)
	run('scoreboard objectives remove orchard')
	// Remove the server garden compound.
	let clear = run('kjs persistent_data server remove garden')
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

`/kubejs persistent_data server merge {garden:{apples:4},harvest:18}` stored both keys. `/kjs persistent_data server merge {garden:{wheat:6}}` added wheat and preserved the apples. The `kjs` alias also accepted `get garden` and `get *` after `persistent_data server`.
