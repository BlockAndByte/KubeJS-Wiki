---
layout: wiki
title: "Change a block translation key"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:purple_glazed_terracotta', block => {
		block.setNameKey('block.minecraft.terracotta')
	})
})
```

## What it does

Purple glazed terracotta now uses the translation key for plain terracotta.
