---
title: "Send block entity data to the client"
topic_id: core.startup.tile-sync
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tile-sync.example1
---

Save this in `kubejs/startup_scripts/tile-sync.js`. Restart the server.

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`info.enableSync()`

`be.sync()`

`info.enableSync()` enables synchronization. Call `be.sync()` after writing the signal on the server.

## Example

```javascript
// Register blocks during startup.
StartupEvents.registry('block',event=>{
	// Create a timer block and configure its block entity.
	event.create('timer_0').blockEntity(info=>{
		// Include block entity data in updates.
		info.enableSync()
		// Run this callback on both sides.
		info.tick(be=>{
			if(!be.level.clientSide&&be.tick===10){
				// Write the signal key with an integer value of 42.
				be.data.putInt('signal',42)
				be.sync()
			}
		})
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

After enabling synchronization, the server changed signal to 42 and sent the update. The client read 42 from the block entity. After loading a signal of 42, tick 7 and cycle 2, `updateTag` and `updatePacket.tag` carried all three values. The packet position matched the block. A block without sync enabled omitted the custom data from its update tag. Loading an empty compound removed all three fields.
