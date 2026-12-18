---
title: Add default glint
topic_id: core.startup.item-modify-glint
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-glint.example
section: Startup scripts
related:
  - core.startup.item-modify-name
  - core.startup.item-modify-add-resist
  - core.startup.item-modify-lore
  - core.startup.change-item-stack-size
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:echo_shard and apply the changes in the callback.
	event.modify('minecraft:echo_shard', item => {
		item.glintOverride = true
	})
})
```

## What it does

A new echo shard reports a glint.
