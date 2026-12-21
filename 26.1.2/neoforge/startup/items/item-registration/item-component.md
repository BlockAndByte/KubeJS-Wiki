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
  - core.startup.item-lifespan
  - core.startup.item-width
  - core.startup.item-crafting
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.component(componentId, value)` sets the item’s default component. Here the boolean enables the enchantment glint.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_component with the settings below.
	// ID, value.
	event.create('kubejs:item_component').component('minecraft:enchantment_glint_override', true)
})
```

## What it does

The item’s default components include an enchantment glint override set to `true`.
