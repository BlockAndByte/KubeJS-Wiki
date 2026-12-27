---
title: "Tick a block entity on both sides"
topic_id: core.startup.tile-tick-both
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tile-tick-both.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/tile-tick-both.js`

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`info.tick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `be => { … }` | Handles each applicable tick. A configured interval limits how often it runs. |

`info.tick(interval, offset, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `interval` | `4` | Time between calls. |
| `offset` | `1` | Initial offset within the tick interval. |
| `callback` | `be => { … }` | Handles each applicable tick. A configured interval limits how often it runs. |

`info.tick(callback)` runs on both sides. The `clientSide` guard restricts the write and sync to the server.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	// Register a synchronized inventory with six slots.
	event.create('timer_0').blockEntity(info => {
		info.enableSync()
		// Tick a block entity on both sides.
		info.inventory(3, 2)
		info.tick(be => {
			if (!be.level.clientSide && be.tick === 10) {
				// Store the integer under the specified key.
				be.data.putInt('signal', 42)
				be.sync()
			}
		})
	})
	// Attach four slots to a second timer.
	event.create('timer_1').blockEntity(info => {
		info.enableSync()
		// Tick a block entity on both sides.
		info.attach('inventory', { width: 2, height: 2 })
		// Tick a block entity on both sides.
		info.tick(4, 1, be => {
			if (!be.level.clientSide && be.tick === 9) {
				// Store the integer under the specified key.
				be.data.putInt('signal', 73)
				be.sync()
			}
		})
	})
	// Register only a client ticker.
	event.create('timer_2').blockEntity(info => info.clientTick(be => {}))
	// Register separate server and client tickers.
	event.create('timer_3').blockEntity(info => {
		info.serverTick(be => {})
		// Tick a block entity on both sides.
		info.clientTick(3, 1, be => {})
	})
})
```

### Example with optional settings

Replace `event.create('timer_0')` with the following expression. Keep the rest of the chain in place.

`event.create('timer_0').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Inside a block entity builder, `info.tick(callback)` advanced the server and client tick counters. The form `info.tick(4, 1, callback)` also ran on both sides. Its server callback sent the value 73 on tick 9. On the server, the first three calls of `tick(callback)` occurred on ticks 0, 1 and 2. Passing interval three and offset two before the callback moved them to ticks 2, 5 and 8. The same interval and offset also produced ticks 2, 5 and 8 on the client.
