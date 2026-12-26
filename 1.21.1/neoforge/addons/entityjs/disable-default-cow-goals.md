---
title: "Disable default cow goals"
topic_id: addon.entityjs.disable-default-cow-goals
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.disable-default-cow-goals.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_disable-default-cow-goals.js`. Restart Minecraft.

## Syntax

`event.create(id, type).defaultGoals(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:still_cow'` | Registry name for the new entry. |
| `type` | `'minecraft:cow'` | Uses the cow as the base entity type. |
| `enabled` | `false` | Controls whether the entity receives its default AI goals. |

`defaultGoals(false)` skips the cow’s normal goal registration. It does not disable physics.

## Example

```javascript
// Register a cow without the usual AI goals.
StartupEvents.registry('entity_type', event => {
	// Provide a new entity ID and the vanilla cow builder.
	event.create('kubejs:still_cow', 'minecraft:cow')
		.defaultGoals(false)
})
```

## What it does

The test cow had an empty goal selector. An ordinary cow in the same level had goals. Other builders behaved differently. A camel, donkey or horse still had two goals with this setting disabled. A cat retained one and a zombie retained three. The goat and piglin goal selectors were empty with either setting. This check does not cover brain activities.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
