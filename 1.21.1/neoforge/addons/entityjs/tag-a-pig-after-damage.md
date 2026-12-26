---
title: "Tag a pig after damage"
topic_id: addon.entityjs.tag-a-pig-after-damage
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.tag-a-pig-after-damage.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_tag-a-pig-after-damage.js`. Restart Minecraft.

## Syntax

`builder.onHurt(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `context => { … }` | Handles incoming damage to the entity. |

`onHurt(callback)` passes a context whose `entity` is the affected mob.

## Example

```javascript
// Install a handler for pigs.
EntityJSEvents.modifyEntity(event => {
	// Select the pig entity type and provide its builder callback.
	event.modify('minecraft:pig', builder => {
		// Mark the pig when this callback runs.
		builder.onHurt(context => context.entity.addTag('observed'))
	})
})
```

## What it does

A pig received the observed tag after a damage call.
