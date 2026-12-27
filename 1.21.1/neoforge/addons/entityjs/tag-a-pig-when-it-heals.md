---
title: "Tag a pig when it heals"
topic_id: addon.entityjs.tag-a-pig-when-it-heals
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.tag-a-pig-when-it-heals.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_tag-a-pig-when-it-heals.js`. Restart Minecraft.

## Syntax

`event.modify(entityId, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entityId` | `'minecraft:pig'` | Entity type whose behavior or attributes should change. |
| `callback` | `builder => { … }` | Receives the selected entry so its properties can be changed. |

`builder.onLivingHeal(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `context => { … }` | Handles a living entity’s healing event. |

`modify(entityId, callback)` exposes the builder. `onLivingHeal(callback)` gives the callback an entity and a healing amount.

## Example

```javascript
// Listen for healing on pigs.
EntityJSEvents.modifyEntity(event => {
	// Supply the pig entity ID and its builder callback.
	event.modify('minecraft:pig', builder => {
		// Tag pigs that receive a positive heal.
		builder.onLivingHeal(context => {
			if (context.healAmount > 0) context.entity.addTag('healed')
		})
	})
})
```

## What it does

A pig healed from three to five health and gained the healed tag. A second pig healed from 5 to 9 after Instant Health and had the same tag. Check after the effect has ticked.
