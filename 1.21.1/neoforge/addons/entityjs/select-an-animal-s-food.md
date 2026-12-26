---
title: "Select an animal’s food"
topic_id: addon.entityjs.select-an-animal-s-food
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.select-an-animal-s-food.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_select-an-animal-s-food.js`. Restart Minecraft.

## Syntax

`event.create(id, type).isFood(ingredient).noEggItem()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:orchard_animal'` | Registry name for the new entry. |
| `type` | `'entityjs:animal'` | Selects the builder type. |
| `ingredient` | `Ingredient.of('minecraft:apple')` | Ingredient to match. |

`isFood(ingredient)` sets the food rule. `noEggItem()` skips creating the spawn egg.

## Example

```javascript
// Register an animal that accepts apples.
StartupEvents.registry('entity_type', event => {
	// Choose the registry ID and animal type.
	event.create('kubejs:orchard_animal', 'entityjs:animal')
		.isFood(Ingredient.of('minecraft:apple'))
		.noEggItem()
})
```

## What it does

The animal accepted an apple as food and rejected a stick. Models and textures are separate resources.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
