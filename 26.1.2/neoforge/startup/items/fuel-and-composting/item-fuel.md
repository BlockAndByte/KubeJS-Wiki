---
title: Set an item burn time
topic_id: core.startup.item-fuel
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-fuel.example
section: Startup scripts
related:
  - core.server.set-a-furnace-fuel
  - core.server.set-a-compostable-item
  - core.server.remove-a-furnace-fuel
  - core.server.remove-a-compostable-item
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).burnTime(ticks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_fuel'` | Registry name for the new entry. |
| `ticks` | `200` | Number of ticks the item burns as fuel. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_fuel with the settings below.
	event.create('kubejs:item_fuel').burnTime(200)
})
```

### Example with optional settings

Replace `event.create('kubejs:item_fuel')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_fuel').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The registered item reports a burn time of 200 ticks.
