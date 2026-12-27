---
title: "Register a furnace fuel"
topic_id: core.startup.furnace-fuel
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.furnace-fuel.example1
---

Save this in `kubejs/startup_scripts/furnace-fuel.js`. Restart the server.

## Syntax

`event.create(id).unstackable().fireResistant(enabled).burnTime(ticks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'ember'` | Registry name for the new entry. |
| `enabled` | `true` | Controls whether the item resists fire damage. |
| `ticks` | `400` | Number of ticks the item burns as fuel. |

`.burnTime(ticks)` sets the custom item’s fuel duration.

## Example

```javascript
// Choose the item registry and provide its callback.
StartupEvents.registry('item', event => {
	// Register a fire-resistant ember and request 400 ticks of burn time.
	event.create('ember').unstackable().fireResistant(true).burnTime(400)
})
```

### Example with optional settings

Replace `event.create('ember')` with the following expression. Keep the rest of the chain in place.

`event.create('ember').rarity('rare').glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.glow(true)` Adds an enchantment glint.

## What it does

The furnace accepted the ember as fuel and rejected the charge item. Forge reported 400 ticks of smelting fuel for the ember and zero for an unconfigured item. The ember with `unstackable()` stacked to one and the control stacked to 64.
