---
title: "Change the maximum health of pigs"
topic_id: addon.entityjs.pig-health
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.pig-health.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_pig-health.js`. Restart Minecraft.

## Syntax

`EntityJSEvents.attributes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `EntityJSEvents.attributes` fires. |

`event.modify(type, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'minecraft:pig'` | Selects the type to use. |
| `callback` | `attributes => { … }` | Receives the selected entry so its properties can be changed. |

`EntityJSEvents.attributes(callback)` lets you select an entity type with `modify(type, callback)`. Pass the attribute ID and its base value to `add`.

## Example

```javascript
// Edit the default attributes used by newly created mobs.
EntityJSEvents.attributes(event => {
	// Select pigs and pass their attribute builder to the callback.
	event.modify('minecraft:pig', attributes => {
		// Set the maximum health attribute to 30 health points.
		attributes.add('minecraft:generic.max_health', 30)
	})
})
```

## What it does

A newly created pig had 30 maximum health points. A cow still had 10.
