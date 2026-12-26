---
title: "Choose the main arm of a living entity"
topic_id: addon.entityjs.choose-the-main-arm-of-a-living-entity
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.choose-the-main-arm-of-a-living-entity.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_choose-the-main-arm-of-a-living-entity.js`. Restart Minecraft.

## Syntax

`event.create(id, type).mainArm(arm)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:left_handed'` | Registry name for the new entry. |
| `type` | `'entityjs:living'` | Selects the builder type. |
| `arm` | `'left'` | Arm the entity uses as its main hand. |

`mainArm(arm)` selects the main arm of the new entity.

## Example

```javascript
// Register a left-handed living entity.
StartupEvents.registry('entity_type', event => {
	// Supply the new ID and the living entity builder.
	event.create('kubejs:left_handed', 'entityjs:living')
		.mainArm('left')
})
```

## What it does

The created entity reported its left arm as its main arm.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
