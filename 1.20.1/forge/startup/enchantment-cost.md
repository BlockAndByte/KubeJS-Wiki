---
title: "Set enchantment cost limits"
topic_id: core.startup.enchantment-cost
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.enchantment-cost.example1
---

Save this in `kubejs/startup_scripts/enchantment-cost.js`. Restart the server.

Run one example per registry ID. Other articles reuse this ID with different callbacks.

## Syntax

`event.create(id).armor().uncommon().curse().minCost(callback).maxCost(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'type0'` | Registry name for the new entry. |
| `minCost.callback` | `level => { … }` | Calculates the minimum enchanting cost for a level. |
| `maxCost.callback` | `level => { … }` | Calculates the maximum enchanting cost for a level. |

`.minCost(callback)` and `.maxCost(callback)` each receive the enchantment level.

## Example

```javascript
// Select the enchantment registry and supply the callback.
StartupEvents.registry('enchantment', event => {
	// Register an armor curse and calculate both costs from the level.
	event.create('type0').armor().uncommon().curse().minCost(level=>level*3).maxCost(level=>level+15)
})
```

### Example with optional settings

Replace `event.create('type0')` with the following expression. Keep the rest of the chain in place.

`event.create('type0').maxLevel(3)`

- `.maxLevel(3)` Caps the enchantment at level 3.

## What it does

Calling the cost functions with level two returned a minimum of six and a maximum of seventeen. The enchantment also reported uncommon rarity and the curse flag.
