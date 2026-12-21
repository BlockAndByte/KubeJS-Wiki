---
title: "Expose tool damage to a diamond hoe model"
topic_id: core.startup.worn-hoe
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.worn-hoe.example1
---

Save this in `kubejs/startup_scripts/worn-hoe.js`. Restart Minecraft and open a world.

## Syntax

`event.register(ingredient, id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `minecraft:diamond_hoe` | Only the diamond hoe gets this property. |
| `id` | `kubejs:worn` | The property name a model can check. |
| `callback` | `stack => stack.damageValue > 0 ? 1 : 0` | Return 1 when damaged and 0 otherwise. |

## Example

```javascript
// Register a model property when the client prepares item models.
ItemEvents.modelProperties(event => {
	// For diamond hoes, expose kubejs:worn as 1 when damaged and 0 otherwise.
	event.register('minecraft:diamond_hoe', 'kubejs:worn', stack => stack.damageValue > 0 ? 1 : 0)
})
```

## What it does

A new or repaired diamond hoe returns 0. A hoe with one point of damage returns 1. The property was absent on a stick. This script supplies a value. To see a texture change, the item model also needs to use that property.
