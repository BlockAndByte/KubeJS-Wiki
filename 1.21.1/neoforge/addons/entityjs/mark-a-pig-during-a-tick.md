---
title: "Mark a pig during a tick"
topic_id: addon.entityjs.mark-a-pig-during-a-tick
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.mark-a-pig-during-a-tick.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_mark-a-pig-during-a-tick.js`. Restart Minecraft.

## Syntax

`builder.tick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `entity => { … }` | Receives the entity on each tick. |

`tick(callback)` receives the entity. A tick handler can run many times, so keep the work small.

## Example

```javascript
// Install a handler for pigs.
EntityJSEvents.modifyEntity(event => {
	// Select the pig entity type and provide its builder callback.
	event.modify('minecraft:pig', builder => {
		// Mark the pig when this callback runs.
		builder.tick(entity => entity.addTag('observed'))
	})
})
```

## What it does

The spawned pig had the observed tag after ten ticks.
