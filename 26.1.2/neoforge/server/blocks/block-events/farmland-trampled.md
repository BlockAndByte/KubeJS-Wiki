---
title: Detect trampled farmland
topic_id: core.server.farmland-trampled
kind: guide
folders:
  - server_scripts
examples:
  - core.server.farmland-trampled.example
section: Server scripts
related:
  - core.server.sand-stop
  - core.server.sand-start
  - core.server.handle-main-hand-block-click
  - core.server.log-breaking
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Handle BlockEvents.farmlandTrampled with the callback below.
// Filter, event handler.
BlockEvents.farmlandTrampled('minecraft:dirt', event => {
	console.info(
		'farmlandTrampled ' +
			event.entity.name.string +
			' fell ' +
			event.distance +
			' onto ' +
			event.block.id
	)
})
```

## What it does

A fall of three blocks turned farmland to dirt. This listener matched the resulting dirt and logged the entity, fall distance and resulting block ID.
