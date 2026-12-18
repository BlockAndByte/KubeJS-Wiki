---
title: Log block placement
topic_id: core.server.log-placement
kind: guide
folders:
  - server_scripts
examples:
  - core.server.log-placement.example
section: Server scripts
related:
  - core.server.log-breaking
  - core.server.random-block-tick
  - core.server.detector-change
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Handle BlockEvents.placed with the callback below.
// Filter, event handler.
BlockEvents.placed('minecraft:cobblestone', event => {
	console.info(
		'placed ' +
			event.block.id +
			' placed by ' +
			event.entity.name.string +
			' in ' +
			event.level.dimension
	)
})
```

## What it does

Prints the placed cobblestone, the player’s name and the dimension. Read `dimension` as a property.
