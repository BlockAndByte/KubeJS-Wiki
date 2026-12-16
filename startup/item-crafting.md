---
layout: wiki
title: "Return a bucket after crafting"
section: Startup scripts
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
