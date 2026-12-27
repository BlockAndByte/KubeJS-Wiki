---
title: "Change food nutrition"
topic_id: core.startup.apple-nutrition
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.apple-nutrition.example1
---

Save this in `kubejs/startup_scripts/apple-nutrition.js`. Restart the server.

## Syntax

`item.setFoodProperties(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `food => { … }` | Configures the item’s food properties. |

`food.hunger(hunger)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `hunger` | `7` | Hunger points restored. |

`item.setFoodProperties(callback)` passes the food builder to the callback. `hunger(7)` sets the nutrition.

## Example

```javascript
// Change an existing item during startup.
ItemEvents.modification(event => {
	// Choose the apple and provide the change callback.
	event.modify('minecraft:apple', item => {
		item.setFoodProperties(food => food.hunger(7))
	})
})
```

To combine settings for `minecraft:apple`, add these lines at the start of the `item => { … }` callback.

- `item.burnTime = 800`
- `item.maxStackSize = 16`

## What it does

The apple reports seven nutrition points. A carrot still reports three.

## Issues

> Assigning the callback to `item.foodProperties` failed during startup on this build. Call `setFoodProperties` explicitly.
