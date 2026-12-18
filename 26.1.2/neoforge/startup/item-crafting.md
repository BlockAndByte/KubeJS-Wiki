---
title: Return a bucket after crafting
topic_id: core.startup.item-crafting
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-crafting.example
section: Startup scripts
related:
  - core.startup.item-fire-option
  - core.startup.item-edible
  - core.startup.item-stack
  - core.startup.item-fuel
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_crafting with the settings below.
	event.create('kubejs:item_crafting').craftingRemainingItem(stack => Item.of('minecraft:bucket'))
})
```

## What it does

The callback returns one empty bucket as the crafting remainder for the registered item.
