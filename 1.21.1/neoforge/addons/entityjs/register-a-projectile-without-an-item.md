---
title: "Register a projectile without an item"
topic_id: addon.entityjs.register-a-projectile-without-an-item
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.register-a-projectile-without-an-item.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_register-a-projectile-without-an-item.js`. Restart Minecraft.

## Syntax

`event.create(id, type).sized(width, height).fireImmune(enabled).noItem()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:practice_shot'` | Registry name for the new entry. |
| `type` | `'entityjs:projectile'` | Selects the builder type. |
| `width` | `0.25` | Width of the hitbox in blocks. |
| `height` | `0.5` | Height of the hitbox in blocks. |
| `enabled` | `true` | Controls immunity to fire damage. |

`noItem()` skips the companion item. `sized(width, height)` sets the hitbox.

## Example

```javascript
// Define an entity for a small projectile.
StartupEvents.registry('entity_type', event => {
	// Select the registry ID and projectile builder.
	event.create('kubejs:practice_shot', 'entityjs:projectile')
		// Set width and height in blocks.
		.sized(0.25, 0.5)
		.fireImmune(true)
		.noItem()
})
```

## What it does

The projectile had a width of 0.25 and height of 0.5. It reported fire immunity. This check does not fire the projectile or test a renderer.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
