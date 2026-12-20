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

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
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
	event.create('timer_2').blockEntity(info => info.clientTick(be => {}))
	event.create('timer_3').blockEntity(info => {
		info.serverTick(be => {})
		// Attach a block inventory.
		info.clientTick(3, 1, be => {})
	})
})
```

## What it does

The call `info.attach('inventory', {width: 2, height: 2})` created four inventory slots. The shorter `info.inventory(3, 2)` created six.
