---
title: "Make an existing item edible"
topic_id: core.startup.change-food
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.change-food.example1
---

Save this in `kubejs/startup_scripts/change-food.js`. Restart the server.

## Syntax

`item.setFoodProperties(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `food => { … }` | Configures the item’s food properties. |

`item.setFoodProperties(callback)` supplies a food builder for the existing item.

## Example

```javascript
// Handle modifications to existing items.
ItemEvents.modification(event => {
	// Select sticks and provide a modification callback.
	event.modify('minecraft:stick', item => {
		item.setFoodProperties(food=>food.hunger(3).saturation(0.5))
	})
})
```

To combine settings for `minecraft:stick`, add these lines at the start of the `item => { … }` callback.

- `item.burnTime = 800`
- `item.maxStackSize = 16`

## What it does

The stick became edible with a nutrition value of three. The same setter changed an apple's nutrition to eight.

## Issues

> The assignment `item.foodProperties = ...` raised a missing property error. Use the explicit setter shown here.

## Related tasks

- [Observe consumption](../server/food-eaten.md)
