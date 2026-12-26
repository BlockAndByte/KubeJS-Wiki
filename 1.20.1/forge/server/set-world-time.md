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

`kubejs/server_scripts/set-world-time.js`

**Use a disposable world. This script changes time and also creates lightning, fireworks and item drops around (0, 80, 0). The first lightning strike can cause damage.**

## Syntax

`l.setTime(ticks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ticks` | `7000` | Elapsed game time to set, in ticks. |

Set elapsed game time. Compare `gametime` with the two daytime readings.

## Example

```javascript
// Set elapsed game time.
let checking = false
// Run the time and spawn checks on server load.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Set elapsed game time.
	const b = l.getBlock(0, 80, 0)
	event.server.runCommandSilent('time set 1000')
	// Capture daytime before setting elapsed time.
	const day = event.server.runCommandSilent('time query daytime')
	l.setTime(7000)
	console.info(
		'time ' +
			event.server.runCommandSilent('time query gametime') +
			'/' +
			day +
			'/' +
			event.server.runCommandSilent('time query daytime')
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
	// Prepare two rockets for a separate check.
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
