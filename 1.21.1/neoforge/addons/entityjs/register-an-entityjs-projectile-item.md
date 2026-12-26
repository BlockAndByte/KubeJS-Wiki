---
title: "Register an EntityJS projectile item"
topic_id: addon.entityjs.register-an-entityjs-projectile-item
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.register-an-entityjs-projectile-item.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_register-an-entityjs-projectile-item.js`. Restart Minecraft.

## Syntax

`event.create(id, type).item(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:practice_ball'` | Registry name for the new entry. |
| `type` | `'entityjs:projectile'` | Selects the builder type. |
| `callback` | `item => { … }` | Configures the item form of the registered block. |

`item(callback)` configures the matching item. `canThrow` accepts a boolean. The three projectile settings accept numbers.

## Example

```javascript
// Create a projectile and its throwable item.
StartupEvents.registry('entity_type', event => {
	// Supply the entity ID and projectile builder type.
	event.create('kubejs:practice_ball', 'entityjs:projectile')
		.item(item => {
			item.canThrow(true)
			item.projectileVelocity(1.5)
			item.projectileInaccuracy(0)
			item.projectileZ(0)
		})
})
```

## What it does

The entity and item both registered under `kubejs:practice_ball`. A separate projectile registered with `noItem()` had no matching item. The check did not measure launch velocity.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
