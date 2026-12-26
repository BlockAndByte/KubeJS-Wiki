---
title: "Disable default horse behavior goals"
topic_id: addon.entityjs.disable-default-horse-behavior-goals
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.disable-default-horse-behavior-goals.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_disable-default-horse-behavior-goals.js`. Restart Minecraft.

## Syntax

`event.create(id, type).defaultBehaviourGoals(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:horse_quiet'` | Registry name for the new entry. |
| `type` | `'minecraft:horse'` | Selects the builder type. |
| `enabled` | `false` | Controls whether the entity receives its default AI goals. |

`defaultBehaviourGoals(false)` opts out of the default goals added by the builder.

## Example

```javascript
// Register a horse with fewer built-in behavior goals.
StartupEvents.registry('entity_type', event => {
	// Supply the new ID and the horse builder type.
	event.create('kubejs:horse_quiet', 'minecraft:horse')
		.defaultBehaviourGoals(false)
})
```

## What it does

Horses, donkeys and camels each had fewer registered goals with the setting disabled than with it enabled. This does not establish that all movement stops. Supply client assets before displaying the entity.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
