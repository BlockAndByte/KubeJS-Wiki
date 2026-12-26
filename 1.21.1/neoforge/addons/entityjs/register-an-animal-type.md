---
title: "Register an animal type"
topic_id: addon.entityjs.register-an-animal-type
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.register-an-animal-type.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_register-an-animal-type.js`. Restart Minecraft.

## Syntax

`event.create(id, type).sized(width, height)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:field_animal'` | Registry name for the new entry. |
| `type` | `'entityjs:animal'` | Selects the builder type. |
| `width` | `0.75` | Width of the hitbox in blocks. |
| `height` | `1` | Height of the hitbox in blocks. |

`create(id, "entityjs:animal")` uses the animal builder. `sized(width, height)` defines the hitbox in blocks.

## Example

```javascript
// Register a small animal with an entity type callback.
StartupEvents.registry('entity_type', event => {
	// Supply the entity ID and the EntityJS animal type.
	event.create('kubejs:field_animal', 'entityjs:animal')
		// Define its width and height in blocks.
		.sized(0.75, 1)
})
```

## What it does

The level created an animal with a width of 0.75 blocks. Supply the model and textures separately.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
