---
title: "Attach a block inventory"
topic_id: core.startup.tile-attachment
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tile-attachment.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/tile-attachment.js`

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`info.attach(type, options)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'inventory'` | Selects the type to use. |
| `options` | `{ width: 2, height: 2 }` | Settings for the attached capability. |

`info.attach(type, options)` creates the two-by-two inventory on `timer_1`. The three-by-two inventory belongs to `timer_0`.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	// Register a synchronized inventory with six slots.
	event.create('timer_0').blockEntity(info => {
		info.enableSync()
		// Attach a block inventory.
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
		// Attach a block inventory.
		info.attach('inventory', { width: 2, height: 2 })
		// Attach a block inventory.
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
		// Attach a block inventory.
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

The call `info.attach('inventory', {width: 2, height: 2})` created four inventory slots. The shorter `info.inventory(3, 2)` created six.
