---
title: "Check a queued block entity event"
topic_id: core.server.queued-block-event
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.queued-block-event.example1
  - core.server.queued-block-event.example2
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Save the following files before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/queued-block-event.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('block', event => {
	// Pass the entry ID and builder type.
	event.create('bell_detector', 'detector').detectorId('alarm')
	event.create('receiver').blockEntity(info => {
		// Pass the key and integer value.
		info.serverTick(1, 0, be => be.data.putInt('count', be.data.getInt('count') + 1))
		// Pass the key and integer value.
		info.eventHandler(7, (tile, value) => tile.data.putInt('value', value))
	})
})
```

`kubejs/server_scripts/queued-block-event.js`

```javascript
// Check a queued block entity event.
let n = 0
ServerEvents.tick(event => {
	n++
	const level = event.server.overworld()
	if (n === 1) event.server.runCommandSilent('forceload add 3 1')
	if (n === 12) {
		// Check a queued block entity event.
		level.getBlock(1, 80, 1).set('kubejs:bell_detector')
		// Check a queued block entity event.
		level.getBlock(2, 80, 1).set('minecraft:redstone_block')
		// Check a queued block entity event.
		level.getBlock(2, 80, 1).set('minecraft:air')
		// Check a queued block entity event.
		var tile = level.getBlock(3, 80, 1)
		tile.set('kubejs:receiver')
		// Check a queued block entity event.
		tile.entity.sendEvent(7, 34)
		console.info('CORE1201 now ' + tile.entity.data.getInt('value') + ' END')
	}
	if (n === 92) {
		console.info(
			// Check a queued block entity event.
			'CORE1201 later ' + level.getBlock(3, 80, 1).entity.data.getInt('value') + ' END'
		)
		// Check a queued block entity event.
		var b = level.getBlock(3, 80, 1)
		// Check a queued block entity event.
		var forward = b.blockState.triggerEvent(level, b.pos, 7, 41)
		// Check a queued block entity event.
		var direct = b.entity.triggerEvent(7, 52)
		console.info(
			'CORE1201 direct ' +
				[
					forward,
					direct,
					b.entity.data.getInt('value'),
					b.entity.data.getInt('count') > 40
				].join('/') +
				' END'
		)
	}
})
```

## What it does

Calling `tile.triggerEvent(7, 52)` directly returned true and the registered handler stored 52.

## Issues

On the tested basic block, `tile.sendEvent(7, 34)` left the stored value at zero after 80 server ticks. The block entity was ticking in a loaded chunk. A direct event on the block state returned false. Use the block entity's direct trigger for this server-side handler.
