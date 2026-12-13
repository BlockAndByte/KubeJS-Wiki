---
layout: wiki
title: "Return a bucket after crafting"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_crafting').craftingRemainingItem(stack => Item.of('minecraft:bucket'))
})
```

## What it does

The callback returns one empty bucket as the crafting remainder for the registered item.
