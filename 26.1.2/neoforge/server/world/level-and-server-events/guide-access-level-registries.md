---
title: Get registry access from a level event
topic_id: core.server.guide-access-level-registries
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-access-level-registries.example
section: Server scripts
related:
  - core.server.guide-access-level-count
  - core.server.guide-access-level-dimension
  - core.server.guide-access-level-server
  - core.server.guide-access-level-level
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the server log when the Overworld loads. A world can load more than once.

```javascript
// Run this example after the server loads.
// Dimension, event handler.
LevelEvents.loaded('minecraft:overworld', event => {
	console.info('Get registry access from a level event = ' + (event.registries != null))
})
```

## What it does

The event supplies a non-null registry access object for the Overworld.
