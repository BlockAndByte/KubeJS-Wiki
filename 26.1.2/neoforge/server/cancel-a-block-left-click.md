---
title: Cancel a block left click
topic_id: core.server.cancel-a-block-left-click
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-a-block-left-click.example
section: Server scripts
related:
  - core.server.cancel-block-drops
  - core.server.change-drops
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle the matching left-click interaction.
BlockEvents.leftClicked('minecraft:stone', event => {
	// Cancel this event.
	event.cancel()
})
```

## What it does

Cancels the stone left-click event. The dirt event remains uncancelled.
