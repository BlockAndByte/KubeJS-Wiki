---
title: "Tag boats when they enter the world"
topic_id: addon.entityjs.tag-boats-when-they-enter-the-world
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.tag-boats-when-they-enter-the-world.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_tag-boats-when-they-enter-the-world.js`. Restart Minecraft.

## Syntax

`boat.onAddedToWorld(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `entity => { … }` | Runs when the entity enters a level. |

`onAddedToWorld(callback)` receives the entity when it joins the level.

## Example

```javascript
// Mark boats as they enter the world.
EntityJSEvents.modifyEntity(event => {
	// Select the boat type and register an arrival callback.
	event.modify('minecraft:boat', boat => {
		boat.onAddedToWorld(entity => entity.addTag('launched'))
	})
})
```

## What it does

A newly spawned boat had the launched tag.
