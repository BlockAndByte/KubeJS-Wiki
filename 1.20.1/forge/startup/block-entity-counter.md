---
title: "Update a block entity counter"
topic_id: core.startup.block-entity-counter
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-entity-counter.example1
---

Save this in `kubejs/startup_scripts/block-entity-counter.js`. Restart the server.

## Syntax

`info.initialData(data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `data` | `{n:3}` | Fields present when the entry is first created. |

`info.initialData(data)` initializes the counter on the block entity. Keep its chunk loaded to observe ticks.

## Example

```javascript
// Select the block registry and supply a callback.
StartupEvents.registry('block', event => {
	// Register the counter and its block entity.
	event.create('counter').blockEntity(info=>{
		info.initialData({n:3})
		// Set three columns, two rows and the accepted item.
		info.inventory(3,2,'minecraft:stick')
		// Listen for event 7 and store its value under the signal key.
		info.eventHandler(7,(be,value)=>be.data.putInt('signal',value))
		// Set a four-tick interval, zero offset and the update callback.
		info.serverTick(4,0,be=>{
			// Write the next value under n.
			be.data.putInt('n',be.data.getInt('n')+1)
			be.save()
		})
	})
})
```

### Example with optional settings

Replace `event.create('counter')` with the following expression. Keep the rest of the chain in place.

`event.create('counter').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Place the counter block in a loaded chunk. Its counter starts at three and increases as the server ticks. The block entity also exposes a six-slot inventory that accepts sticks and rejects coal. Event 7 stores its numeric payload under `signal`. The callback-only `serverTick` form ran on ticks 0, 1 and 2. With an interval of four and offset one, the first calls were on ticks 1, 5 and 9. A negative offset acted like zero. Keep the offset below the interval. With interval three and offset three the callback never ran during the check. Calling `save()` marked the containing chunk for saving. A second block entity built with the same information kept the supplied position and configuration.
