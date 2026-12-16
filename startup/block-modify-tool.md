---
layout: wiki
title: "Change the correct tool requirement"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:brown_glazed_terracotta', block => {
		block.setRequiresTool(false)
	})
})
```

## What it does

The correct-tool requirement on brown glazed terracotta is `false` after startup.
