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
  - core.startup.item-crafting
  - core.startup.item-fire
  - core.startup.item-stack
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).fireResistant(enabled).fireResistant(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_fire_option'` | Registry name for the new entry. |
| `fireResistant.enabled` | `true` | Controls whether the item resists fire damage. |
| `fireResistant.enabled (2)` | `false` | Controls whether the item resists fire damage. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_fire_option with the settings below.
	event.create('kubejs:item_fire_option').fireResistant(true).fireResistant(false)
})
```

### Example with optional settings

Replace `event.create('kubejs:item_fire_option')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_fire_option').rarity('rare').glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

Enables fire resistance and then clears it. The final item has no damage resistance component.
