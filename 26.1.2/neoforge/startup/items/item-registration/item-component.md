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

`event.create(id).component(componentId, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_component'` | Registry name for the new entry. |
| `componentId` | `'minecraft:enchantment_glint_override'` | Identifier of the component being assigned. |
| `value` | `true` | Content assigned to this component. |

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

### Example with optional settings

Replace `event.create('kubejs:item_component')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_component').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The item’s default components include an enchantment glint override set to `true`.
