---
title: "Add a part to a custom cow"
topic_id: addon.entityjs.add-a-part-to-a-custom-cow
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.add-a-part-to-a-custom-cow.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_add-a-part-to-a-custom-cow.js`. Restart Minecraft.

## Syntax

`event.create(id, type).addPartEntity(name, width, height, callback).onEffectAdded(callback).addAnimationController(name, transition, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:nose_cow'` | Registry name for the new entry. |
| `type` | `'minecraft:cow'` | Uses the cow as the base entity type. |
| `addPartEntity.name` | `'nose'` | Name used to identify the entry. |
| `width` | `0.25` | Horizontal size of the area. |
| `height` | `0.25` | Vertical size of the area. |
| `addPartEntity.callback` | `part => { … }` | Configures the additional part of the entity. |
| `onEffectAdded.callback` | `ctx => { … }` | Handles a newly applied status effect. |
| `addAnimationController.name` | `'rest'` | Name that identifies this animation controller. |
| `transition` | `0` | Transition length in ticks. |
| `addAnimationController.callback` | `state => { … }` | Evaluates the animation state for the controller. |

`addPartEntity(name, width, height, callback)` defines a named part. `tickPart(name, x, y, z)` updates its offset.

## Example

```javascript
// Add a small extra hitbox to a custom cow.
StartupEvents.registry('entity_type', event => {
	// Register a new ID with the cow builder.
	event.create('kubejs:nose_cow', 'minecraft:cow')
		// Set the part name, width, height and an empty setup callback.
		.addPartEntity('nose', 0.25, 0.25, part => {})
		.onEffectAdded(ctx => ctx.entity.addTag('received_effect'))
		// Give the controller a name, transition time in ticks and an inactive predicate.
		.addAnimationController('rest', 0, state => false)
})
```

## What it does

The extra part was available under the name `nose`. A separate server check moved it one block up. The effect callback added a tag and the controller registered without playing an animation.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
