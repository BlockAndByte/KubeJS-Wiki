---
title: Handle an item interaction with an entity
topic_id: core.server.handle-an-item-entity-interaction
kind: guide
folders:
  - server_scripts
examples:
  - core.server.handle-an-item-entity-interaction.example
section: Server scripts
related:
  - core.server.handle-a-destroyed-item
  - core.server.handle-a-smelted-item
  - core.server.handle-an-item-pickup
  - core.server.handle-an-item-right-click
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Handle ItemEvents.entityInteracted with the callback below.
// Filter, event handler.
ItemEvents.entityInteracted('minecraft:stick', event => {
	// Player using the values below.
	event.player.addTag('kubejs_stick_interaction')
})
```

## What it does

Tags the player when they interact with an entity using a stick.
