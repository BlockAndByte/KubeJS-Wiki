---
title: "Register a tamable mob"
topic_id: addon.entityjs.register-a-tamable-mob
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.register-a-tamable-mob.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_register-a-tamable-mob.js`. Restart Minecraft.

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:watch_pet'` | Registry name for the new entry. |
| `type` | `'entityjs:tamable'` | Selects the builder type. |

`event.create(id, type)` registers a new entity type. Use the spelling `entityjs:tamable` for this builder.

## Example

```javascript
// Register a custom tamable mob without spawning it.
StartupEvents.registry('entity_type', event => {
	// Supply the new ID and the tamable builder.
	event.create('kubejs:watch_pet', 'entityjs:tamable')
})
```

## What it does

The server created a mob of this type for the [anger timer check](set-a-tamable-mob-s-anger-timer.md).

**Before spawning** Supply a model and texture first. The client crashed when it tried to render the test mob without its geometry file.
