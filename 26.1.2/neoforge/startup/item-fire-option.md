---
title: Remove fire resistance
topic_id: core.startup.item-fire-option
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-fire-option.example
section: Startup scripts
related:
  - core.startup.item-damage
  - core.startup.item-remove-effect
  - core.startup.item-edible
  - core.startup.item-crafting
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_fire_option with the settings below.
	event.create('kubejs:item_fire_option').fireResistant(true).fireResistant(false)
})
```

## What it does

Enables fire resistance and then clears it. The final item has no damage resistance component.
