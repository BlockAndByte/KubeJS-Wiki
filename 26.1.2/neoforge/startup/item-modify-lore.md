---
title: Add default lore
topic_id: core.startup.item-modify-lore
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-lore.example
section: Startup scripts
related:
  - core.startup.item-modify-add-resist
  - core.startup.item-modify-glint
  - core.startup.change-item-stack-size
  - core.startup.item-modify-key
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:nautilus_shell and apply the changes in the callback.
	event.modify('minecraft:nautilus_shell', item => {
		item.lore = [Text.of('Ocean treasure')]
	})
})
```

## What it does

A nautilus shell has a first lore line reading `Ocean treasure`.
