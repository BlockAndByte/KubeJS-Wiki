---
title: "Read persistent data after a restart"
topic_id: core.server.persist-across-restarts
kind: guide
folders:
  - server_scripts
examples:
  - core.server.persist-across-restarts.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/persist-across-restarts.js`

This is the readback half of the check. It assumes the Nether is available and reads existing values from the saved world. It does not create the pig or write the initial data.

## Syntax

`ServerEvents.tick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.tick` fires. |

`s.overworld()`

Runs on each server tick.

## Example

```javascript
// Read persistent data after a restart.
let tick = 0
// Read saved values on the selected tick.
ServerEvents.tick(event => {
	if (++tick !== 25) return
	// Get the running server.
	const s = event.server
	// Read the Overworld.
	const l = s.overworld()
	// Look up the Nether.
	const nether = s.getLevel('minecraft:the_nether')
	console.info('server ' + s.persistentData.getInt('testVisits'))
	console.info(
		'levels ' +
			l.persistentData.getString('testSite') +
			'/' +
			nether.persistentData.getString('testSite')
	)
	l.entities.forEach(pig => {
		if (pig.type === 'minecraft:pig')
			console.info(
				'pig ' +
					pig.persistentData.getInt('testAge') +
					'/' +
					pig.isNoAi()
			)
	})
})
```

## What it does

Use `server.persistentData` for a shared value and `level.persistentData` for a value specific to a dimension. After a clean shutdown and restart, the server retained the integer 17. The same key on the Overworld and Nether retained two different strings. A saved pig also kept its own integer and its disabled AI setting.
