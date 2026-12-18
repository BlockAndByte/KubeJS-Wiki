---
title: Set a component directly
topic_id: core.startup.item-modify-components
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-components.example
section: Startup scripts
related:
  - core.startup.item-modify-remove
  - core.startup.item-modify-item-name
  - core.startup.item-modify-base
  - core.startup.item-modify-lock
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:rabbit_foot and apply the changes in the callback.
	event.modify('minecraft:rabbit_foot', item => {
		// Component, value.
		item.set('minecraft:enchantment_glint_override', true)
	})
})
```

## What it does

New rabbit foot stacks report a glint.
