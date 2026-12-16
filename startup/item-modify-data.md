---
layout: wiki
title: "Set default custom data"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:clay_ball', item => {
		item.setCustomData({ garden: true })
	})
})
```

## What it does

Clay ball stacks contain `garden` set to true in their custom data.
