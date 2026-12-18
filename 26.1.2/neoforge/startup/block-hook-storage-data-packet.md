---
title: Create a block entity update packet
topic_id: core.startup.block-hook-storage-data-packet
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-storage-data-packet.example
section: Startup scripts
related:
  - core.startup.block-hook-storage-data-unknown
  - core.startup.block-hook-storage-data-placer
  - core.startup.block-hook-storage-data-handler
  - core.server.handle-block-entity-tick
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_data_packet`. Right-click it while holding stone and check the server log.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_data_packet with the settings below.
	event
		.create('kubejs:block_hook_storage_data_packet')
		.blockEntity(info => {
			info.enableSync()
		})
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Store the update packet result in result.
			const result = String(be.updatePacket != null)
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Enables synchronization and checks for an update packet. The log shows `true` for a non-null packet. This checks packet creation only.
