---
title: Change nutrition and saturation
topic_id: core.startup.item-modify-food
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-food.example
section: Startup scripts
related:
  - core.startup.item-modify-rocket
  - core.startup.item-modify-rarity
  - core.startup.item-modify-remainder
  - core.startup.item-modify-durability
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`item.setFood(nutrition, saturationModifier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `nutrition` | `5` | Hunger points restored by the food. |
| `saturationModifier` | `0.5` | Multiplier used to calculate the saturation restored. |

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:beetroot'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

`item.setFood(nutrition, saturationModifier)` uses a multiplier for the second value. Here `5 × 2 × 0.5` gives 5 saturation points.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:beetroot and apply the changes in the callback.
	event.modify('minecraft:beetroot', item => {
		// Give beetroot 5 nutrition and a saturation modifier of 0.5.
		item.setFood(5, 0.5)
	})
})
```

To combine settings for `minecraft:beetroot`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

Beetroot has 5 nutrition and 5 saturation points after applying a 0.5 saturation modifier.

To register a new food, see [set food values](../food-builders/item-food.md).

## Related tasks

- [Observe consumption](../../../server/items/item-events/eat-apple.md)
