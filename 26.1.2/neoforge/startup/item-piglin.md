---
title: Set piglin neutrality
topic_id: core.startup.item-piglin
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-piglin.example
section: Startup scripts
related:
  - core.startup.item-food
  - core.startup.item-gaze
  - core.startup.tool-shears
  - core.startup.item-animation
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_piglin with the settings below.
	event.create('kubejs:item_piglin').makesPiglinsNeutral(true)
})
```

## What it does

The piglin neutrality check returns `true` for this stack.
