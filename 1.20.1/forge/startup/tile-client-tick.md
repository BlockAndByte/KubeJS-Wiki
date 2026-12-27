---
title: "Tick a block entity on the client"
topic_id: core.startup.tile-client-tick
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tile-client-tick.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/tile-client-tick.js`

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`info.clientTick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `be => { … }` | Runs at the configured interval. |

`info.clientTick(interval, offset, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `interval` | `3` | Time between calls. |
| `offset` | `1` | Initial offset within the tick interval. |
| `callback` | `be => { … }` | Runs at the configured interval. |

`info.clientTick(callback)` registers a client-only ticker on `timer_2`. Its empty callback does not print a count.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	// Register a synchronized inventory with six slots.
	event.create('timer_0').blockEntity(info => {
		info.enableSync()
		// Tick a block entity on the client.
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
		// Tick a block entity on the client.
		info.attach('inventory', { width: 2, height: 2 })
		// Tick a block entity on the client.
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
		// Tick a block entity on the client.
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

With only `info.clientTick(callback)`, the client counter advanced and the server counter stayed at zero. The three-argument form `info.clientTick(3, 1, callback)` also advanced the client counter. The callback-only form ran on client ticks 0, 1 and 2. Interval four and offset one produced ticks 1, 5 and 9. Interval three and offset three produced no calls in the test.
