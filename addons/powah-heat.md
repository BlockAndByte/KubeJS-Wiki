---
layout: wiki
title: "Set a block heat source"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Assign a heat value to a block.

```javascript
// Register a heat source for Powah.
PowahEvents.registerHeatSource(event => {
	// Give obsidian a heat value of 350.
	event.addBlock('minecraft:obsidian', 350)
})
```

## What it does

The heat source lookup returns 350 for obsidian.
