---
layout: wiki
title: "Cancel a block left click"
section: Server scripts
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
