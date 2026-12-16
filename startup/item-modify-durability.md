---
layout: wiki
title: "Change the durability limit"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:golden_hoe', item => {
		item.setMaxDamage(505)
	})
})
```

## What it does

A golden hoe reports 505 maximum damage.
