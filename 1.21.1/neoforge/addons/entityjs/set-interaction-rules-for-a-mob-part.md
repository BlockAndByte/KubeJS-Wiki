---
title: "Set interaction rules for a mob part"
topic_id: addon.entityjs.set-interaction-rules-for-a-mob-part
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.set-interaction-rules-for-a-mob-part.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_set-interaction-rules-for-a-mob-part.js`. Restart Minecraft.

## Syntax

`mob.addPartEntity(name, width, height, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'nose'` | Name used to identify the entry. |
| `width` | `0.5` | Horizontal size of the area. |
| `height` | `0.5` | Vertical size of the area. |
| `callback` | `part => { … }` | Configures the additional part of the entity. |

`addPartEntity(name, width, height, callback)` attaches a named part to its parent. `isPickable` takes a boolean and `isAttackable` takes a callback.

## Example

```javascript
// Register a mob with a selectable nose.
StartupEvents.registry('entity_type', event => {
	// Name the mob and choose the EntityJS mob builder.
	const mob = event.create('kubejs:part_host', 'entityjs:mob')
	// Set the part name, width, height and setup callback.
	mob.addPartEntity('nose', 0.5, 0.5, part => {
		part.isPickable(true)
		part.isAttackable(() => false)
		part.canFreeze(() => false)
		part.setMaxFallDistance(() => 9)
	})
})
```

## What it does

The nose reported that it was selectable, could not be attacked or frozen and had a maximum fall distance of nine. The server checked it before spawning. Supply client assets before displaying the mob.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
