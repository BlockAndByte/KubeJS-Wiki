---
title: Set an item component
topic_id: core.startup.item-component
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-component.example
section: Startup scripts
related:
  - core.startup.item-stack
  - core.startup.item-fuel
  - core.startup.item-lifespan
  - core.startup.item-width
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_component with the settings below.
	event.create('kubejs:item_component').component('minecraft:enchantment_glint_override', true)
})
```

## What it does

The item’s default components include an enchantment glint override set to `true`.
