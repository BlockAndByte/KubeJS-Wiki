---
title: Detect sand starting to fall
topic_id: core.server.sand-start
kind: guide
folders:
  - server_scripts
examples:
  - core.server.sand-start.example
section: Server scripts
related:
  - core.server.detector-on
  - core.server.sand-stop
  - core.server.farmland-trampled
  - core.server.handle-main-hand-block-click
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Handle BlockEvents.startedFalling with the callback below.
// Filter, event handler.
BlockEvents.startedFalling('minecraft:sand', event => {
	console.info(
		'startedFalling ' + event.block.id + ' started falling as ' + event.entity.type
	)
})
```

## What it does

Logs the sand block and the `minecraft:falling_block` entity created when it begins to fall.
