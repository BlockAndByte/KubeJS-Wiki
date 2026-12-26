---
title: "Set a chicken’s initial egg timer"
topic_id: addon.entityjs.set-a-chicken-s-initial-egg-timer
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.set-a-chicken-s-initial-egg-timer.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_set-a-chicken-s-initial-egg-timer.js`. Restart Minecraft.

## Syntax

`event.create(id, type).eggTime(callback).eggItem(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:hen'` | Registry name for the new entry. |
| `type` | `'minecraft:chicken'` | Selects the builder type. |
| `eggTime.callback` | `chicken => { … }` | Determines the wait before the next egg. |
| `eggItem.callback` | `egg => { … }` | Selects the item laid as an egg. |

`eggTime(callback)` returns a delay in ticks. `eggItem(callback)` configures the spawn egg independently.

## Example

```javascript
// Set a chicken's egg timer and spawn egg colors.
StartupEvents.registry('entity_type', event => {
	// Supply the new type ID and the chicken builder.
	event.create('kubejs:hen', 'minecraft:chicken')
		.eggTime(chicken => 1200)
		.eggItem(egg => {
			egg.backgroundColor(0xFFFFFF)
			egg.highlightColor(0xFF0000)
		})
})
```

## What it does

The new chicken started with a timer of 1,200 ticks. The spawn egg returned white and red for its two color layers.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
