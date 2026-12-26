---
title: "Mark a pig during an AI step"
topic_id: addon.entityjs.mark-a-pig-during-an-ai-step
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.mark-a-pig-during-an-ai-step.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_mark-a-pig-during-an-ai-step.js`. Restart Minecraft.

## Syntax

`builder.aiStep(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `entity => { … }` | Runs during the entity’s AI update. |

`aiStep(callback)` receives the living entity. The callback can run repeatedly.

## Example

```javascript
// Install a handler for pigs.
EntityJSEvents.modifyEntity(event => {
	// Select the pig entity type and provide its builder callback.
	event.modify('minecraft:pig', builder => {
		// Mark the pig when this callback runs.
		builder.aiStep(entity => entity.addTag('observed'))
	})
})
```

## What it does

The pig gained the observed tag within ten ticks. Repeated calls leave a single tag.
