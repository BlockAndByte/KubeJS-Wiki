---
layout: wiki
title: "Change an item translation key"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:amethyst_shard', item => {
		item.setNameKey('item.minecraft.diamond')
	})
})
```

## What it does

The amethyst shard uses the diamond translation key. Its item ID stays the same.
