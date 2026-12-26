---
title: "Tag an entity after taming"
topic_id: addon.entityjs.tag-an-entity-after-taming
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.tag-an-entity-after-taming.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_tag-an-entity-after-taming.js`. Restart Minecraft.

## Syntax

`event.create(id, type).onTamed(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:petb'` | Registry name for the new entry. |
| `type` | `'entityjs:tamable'` | Selects the builder type. |
| `callback` | `context => { … }` | Runs when the entity is tamed. |

`onTamed(callback)` receives the player and entity after taming. The callback adds an entity tag.

## Example

```javascript
// Mark a mob after it has been tamed.
StartupEvents.registry('entity_type', event => {
	// Supply the new mob ID and tamable builder.
	event.create('kubejs:petb', 'entityjs:tamable')
		.onTamed(context => context.entity.addTag('trained'))
})
```

## What it does

Calling the taming action with a player added the trained tag to the custom mob.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
