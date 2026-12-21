---
title: "Expose stack size to item models"
topic_id: core.startup.stack-size-property
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.stack-size-property.example1
---

Save this in `kubejs/startup_scripts/stack-size-property.js`. Restart Minecraft and open a world.

## Syntax

`event.registerAll(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `kubejs:multiple` | The property name shared by all items. |
| `callback` | `stack => stack.count > 1 ? 1 : 0` | Return 1 for a stack of two or more. |

## Example

```javascript
// Register a model property when the client prepares item models.
ItemEvents.modelProperties(event => {
	// For every item, set kubejs:multiple to 1 for stacks larger than one.
	event.registerAll('kubejs:multiple', stack => stack.count > 1 ? 1 : 0)
})
```

## What it does

One stick and a single diamond hoe returned 0. Two sticks and a full stack of diamonds returned 1. This script supplies a value. To see a texture change, the item model also needs to use that property.
