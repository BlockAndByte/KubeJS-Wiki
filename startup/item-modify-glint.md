---
layout: wiki
title: "Add default glint"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:echo_shard', item => {
		item.setGlintOverride(true)
	})
})
```

## What it does

A new echo shard reports a glint.
