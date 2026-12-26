---
title: "Choose an eye entity’s item stack"
topic_id: addon.entityjs.choose-an-eye-entity-s-item-stack
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.choose-an-eye-entity-s-item-stack.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_choose-an-eye-entity-s-item-stack.js`. Restart Minecraft.

## Syntax

`event.create(id, type).noItem().getItem(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:pearl_eye'` | Registry name for the new entry. |
| `type` | `'minecraft:eye_of_ender'` | Selects the builder type. |
| `callback` | `eye => { … }` | Returns the item stack represented by the eye. |

`noItem()` skips registration of a new item. `getItem(callback)` supplies the stack for the entity.

## Example

```javascript
// Set the item returned by a custom eye entity.
StartupEvents.registry('entity_type', event => {
	// Supply the entity ID and the Eye of Ender builder type.
	event.create('kubejs:pearl_eye', 'minecraft:eye_of_ender')
		.noItem()
		.getItem(eye => Item.of('minecraft:ender_pearl'))
})
```

## What it does

The entity returned a vanilla ender pearl. Its custom ID did not register as an item. The check did not render the entity.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
