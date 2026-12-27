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

`kubejs/startup_scripts/queued-block-event.js`

This example force-loads the Overworld chunk at (3, 1) and places test blocks. Use a fresh disposable world. After the check, remove the script and run `/forceload remove 3 1` in the Overworld.

## Syntax

`tile.entity.sendEvent(id, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `7` | Numeric code that selects the event handler. |
| `value` | `34` | Data passed to the event handler. |

`b.blockState.triggerEvent(level, position, eventId, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World where the operation takes place. |
| `position` | `b.pos` | Block position in the level. |
| `eventId` | `7` | Numeric identifier used to route the block event. |
| `data` | `41` | Numeric payload delivered to the block event handler. |

`b.entity.triggerEvent(id, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `7` | Numeric code that selects the event handler. |
| `value` | `52` | Data passed to the event handler. |

`tile.entity.sendEvent(id, value)` queues an event. Compare forwarding through the state with calling `b.entity.triggerEvent(id, value)` directly.

## Examples

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	// The first argument names the entry. The second selects its builder.
	event.create('bell_detector', 'detector').detectorId('alarm')
	// Register a receiver with an event handler.
	event.create('receiver').blockEntity(info => {
		// Store the integer under the specified key.
		info.serverTick(1, 0, be => be.data.putInt('count', be.data.getInt('count') + 1))
		// Store the integer under the specified key.
		info.eventHandler(7, (tile, value) => tile.data.putInt('value', value))
	})
})
```

`kubejs/server_scripts/queued-block-event.js`

```javascript
// Check a queued block entity event.
let n = 0
// Compare event delivery over successive server ticks.
ServerEvents.tick(event => {
	n++
	// Select the Overworld.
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
		console.info('now ' + tile.entity.data.getInt('value'))
	}
	if (n === 92) {
		console.info(
			// Check a queued block entity event.
			'later ' + level.getBlock(3, 80, 1).entity.data.getInt('value')
		)
		// Check a queued block entity event.
		var b = level.getBlock(3, 80, 1)
		// Check a queued block entity event.
		var forward = b.blockState.triggerEvent(level, b.pos, 7, 41)
		// Check a queued block entity event.
		var direct = b.entity.triggerEvent(7, 52)
		console.info(
			'direct ' +
				[
					forward,
					direct,
					b.entity.data.getInt('value'),
					b.entity.data.getInt('count') > 40
				].join('/')
		)
	}
})
```

### Example with optional settings

Replace `event.create('bell_detector', 'detector')` with the following expression. Keep the rest of the chain in place.

`event.create('bell_detector', 'detector').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

Calling `tile.triggerEvent(7, 52)` directly returned true and the registered handler stored 52.

## Issues

> On the tested basic block, `tile.sendEvent(7, 34)` left the stored value at zero after 80 server ticks. The block entity was ticking in a loaded chunk. A direct event on the block state returned false. Use the block entity's direct trigger for this server-side handler.
