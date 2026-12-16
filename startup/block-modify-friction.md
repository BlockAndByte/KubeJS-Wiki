---
layout: wiki
title: "Change friction"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:white_glazed_terracotta', block => {
		block.setFriction(0.875)
	})
})
```

## What it does

White glazed terracotta has a friction value of 0.875.
