---
title: "Select taming food by ingredient or predicate"
topic_id: addon.entityjs.select-taming-food-by-ingredient-or-predicate
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.select-taming-food-by-ingredient-or-predicate.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_select-taming-food-by-ingredient-or-predicate.js`. Restart Minecraft.

## Syntax

`event.create(id, type).tamableFood(ingredient).tamableFoodPredicate(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:friendly_pet'` | Registry name for the new entry. |
| `type` | `'entityjs:tamable'` | Selects the builder type. |
| `ingredient` | `'minecraft:apple'` | Ingredient to match. |
| `callback` | `context => { … }` | Tests whether the offered item can tame this entity. |

`tamableFood(ingredient)` checks the supplied ingredient. `tamableFoodPredicate(callback)` checks an item context. Either match is sufficient.

## Example

```javascript
// Give a tamable mob two ways to recognize a treat.
StartupEvents.registry('entity_type', event => {
	// Supply the entity ID and tamable mob builder.
	event.create('kubejs:friendly_pet', 'entityjs:tamable')
		.tamableFood('minecraft:apple')
		.tamableFoodPredicate(context => context.item.id == 'minecraft:carrot')
})
```

## What it does

The tamable mob accepted apples and carrots and rejected sticks. The predicate alone rejected the apple, so the ingredient supplied that match.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
