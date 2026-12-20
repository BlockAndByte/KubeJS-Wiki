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

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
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
	event.create('timer_2').blockEntity(info => info.clientTick(be => {}))
	event.create('timer_3').blockEntity(info => {
		info.serverTick(be => {})
		// Tick a block entity on the client.
		info.clientTick(3, 1, be => {})
	})
})
```

## What it does

With only `info.clientTick(callback)`, the client counter advanced and the server counter stayed at zero. The three-argument form `info.clientTick(3, 1, callback)` also advanced the client counter. The callback-only form ran on client ticks 0, 1 and 2. Interval four and offset one produced ticks 1, 5 and 9. Interval three and offset three produced no calls in the test.
