---
title: Handle removal of an existing entity
topic_id: addon.entityjs.handle-removal-of-an-existing-entity
kind: guide
addon_id: entityjs
folders:
  - startup_scripts
examples:
  - addon.entityjs.handle-removal-of-an-existing-entity.example
section: Addons
---

Put this example in `kubejs/startup_scripts/`.

## Syntax

Select rabbits in `event.modify(type, callback)`. The function passed to `builder.onRemovedFromWorld` receives the removed rabbit.

## Example

```javascript
// Handle EntityJSEvents.modifyEntity with the callback below.
EntityJSEvents.modifyEntity(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:rabbit and apply the changes in the callback.
	event.modify('minecraft:rabbit', builder => {
		builder.onRemovedFromWorld(entity => entity.addTag('audit_entityjs_removed'))
	})
})
```

## What it does

Removing a spawned rabbit triggers its callback and sets the tag. For an existing cow, `onAddedToWorld` ran on the server. `onRemovedFromWorld` ran on both sides, and `onClientRemoval` ran on the client. If a callback should change gameplay only once, keep that change on the server.
