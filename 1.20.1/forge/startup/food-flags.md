---
title: "Turn off food properties"
topic_id: core.startup.food-flags
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.food-flags.example1
---

Save this in `kubejs/startup_scripts/food-flags.js`. Restart the server.

## Syntax

`food.hunger(hunger).meat(enabled).alwaysEdible(enabled).fastToEat(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `hunger` | `1` | Hunger points restored. |
| `meat.enabled` | `false` | Marks the food as meat when enabled. |
| `alwaysEdible.enabled` | `false` | Determines whether a player with full hunger can eat this food. |
| `fastToEat.enabled` | `false` | Controls whether consumption uses the shorter eating animation. |

`.alwaysEdible(false)` disables eating at full hunger. Meat and fast eating have separate switches.

## Example

```javascript
// Choose the item registry and supply a callback.
StartupEvents.registry('item', event => {
	// Register a snack with all three optional flags off.
	event.create('snack').food(food=>food.hunger(1).meat(false).alwaysEdible(false).fastToEat(false))
})
```

## What it does

The snack reports false for meat, always edible and fast eating. Calling the same three methods with no arguments on the meal enabled all three.
