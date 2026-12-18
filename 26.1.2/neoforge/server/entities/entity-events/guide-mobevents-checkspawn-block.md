---
title: Read a spawn check’s block
topic_id: core.server.guide-mobevents-checkspawn-block
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-checkspawn-block.example
section: Server scripts
related:
  - core.server.handle-entity-drops
  - core.server.guide-mobevents-checkspawn-spawner
  - core.server.guide-mobevents-afterhurt-damage
  - core.server.guide-mobevents-beforehurt-damage
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Check the server log when a chicken spawns.

```javascript
// Handle EntityEvents.checkSpawn with the callback below.
// Filter, event handler.
EntityEvents.checkSpawn('minecraft:chicken', event => {
	console.info('Read a spawn checks block = ' + (event.block != null))
})
```

## What it does

The event supplied a block at the spawn position. This can exist even when the spawner wrapper has no block.
