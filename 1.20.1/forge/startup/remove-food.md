---
title: "Remove food properties"
topic_id: core.startup.remove-food
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.remove-food.example1
---

Save this in `kubejs/startup_scripts/remove-food.js`. Restart the server.

## Syntax

`item.overrideFood(overrideFood)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `overrideFood` | `null` | Replacement food settings. Passing null removes the food properties. |

`item.overrideFood(null)` removes the existing food properties.

## Example

```javascript
// Handle modifications to existing items.
ItemEvents.modification(event => {
	// Select bread and remove its food properties.
	event.modify('minecraft:bread', item => item.overrideFood(null))
})
```

## What it does

Bread stopped reporting itself as edible when its food properties were set to null.
