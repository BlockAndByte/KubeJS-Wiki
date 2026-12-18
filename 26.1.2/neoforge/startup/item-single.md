---
title: Make an item unstackable
topic_id: core.startup.item-single
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-single.example
section: Startup scripts
related:
  - core.startup.item-only
  - core.startup.item-quick
  - core.startup.item-fire
  - core.startup.item-damage
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_single with the settings below.
	event.create('kubejs:item_single').unstackable()
})
```

## What it does

Limits the new item to one per stack.
