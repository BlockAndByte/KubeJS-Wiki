---
title: "Set elapsed game time"
topic_id: core.server.set-world-time
kind: guide
folders:
  - server_scripts
examples:
  - core.server.set-world-time.example1
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/set-world-time.js`

```javascript
// Set elapsed game time.
let checking = false
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	// Set elapsed game time.
	const b = l.getBlock(0, 80, 0)
	event.server.runCommandSilent('time set 1000')
	const day = event.server.runCommandSilent('time query daytime')
	l.setTime(7000)
	console.info(
		'CORE1201 time ' +
			event.server.runCommandSilent('time query gametime') +
			'/' +
			day +
			'/' +
			event.server.runCommandSilent('time query daytime') +
			' END'
	)
	checking = true
	b.spawnLightning()
	b.spawnLightning(true)
	// Set elapsed game time.
	b.spawnLightning(true, null)
	// Set elapsed game time.
	l.spawnLightning(0, 81, 0, true)
	// Set elapsed game time.
	l.spawnLightning(0, 82, 0, true, null)
	const rockets = Item.fireworks({ flight: 1, lifetime: 37 })
	b.spawnFireworks(rockets)
	// Set elapsed game time.
	l.spawnFireworks(0, 82, 0, rockets)
	b.popItem(Item.of('minecraft:apple'))
	// Set elapsed game time.
	b.popItemFromFace(Item.of('minecraft:stick'), 'east')
	checking = false
})
```

## What it does

The server set daytime to 1,000 before calling `level.setTime(7000)`. The command `time query gametime` then reported 7,000 and `time query daytime` still reported 1,000.
