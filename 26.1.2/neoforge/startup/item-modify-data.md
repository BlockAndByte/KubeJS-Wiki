---
title: Set default custom data
topic_id: core.startup.item-modify-data
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-data.example
section: Startup scripts
related:
  - core.startup.item-modify-resist
  - core.startup.item-modify-state
  - core.startup.item-modify-model
  - core.startup.item-modify-potion-contents
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:clay_ball and apply the changes in the callback.
	event.modify('minecraft:clay_ball', item => {
		item.customData = { garden: true }
	})
})
```

## What it does

Clay ball stacks contain `garden` set to true in their custom data.
