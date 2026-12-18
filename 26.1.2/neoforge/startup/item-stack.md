---
title: Set a stack limit
topic_id: core.startup.item-stack
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-stack.example
section: Startup scripts
related:
  - core.startup.item-edible
  - core.startup.item-crafting
  - core.startup.item-fuel
  - core.startup.item-component
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_stack with the settings below.
	event.create('kubejs:item_stack').maxStackSize(24)
})
```

## What it does

Sets the new item’s stack limit to 24.
