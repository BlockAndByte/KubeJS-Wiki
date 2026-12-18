---
title: Reject cactus damage
topic_id: core.startup.item-damage
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-damage.example
section: Startup scripts
related:
  - core.startup.item-single
  - core.startup.item-fire
  - core.startup.item-remove-effect
  - core.startup.item-fire-option
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_damage with the settings below.
	event.create('kubejs:item_damage').canBeHurtBy((stack, source) => false)
})
```

## What it does

The callback rejects both cactus and fire damage in the item’s damage check.
