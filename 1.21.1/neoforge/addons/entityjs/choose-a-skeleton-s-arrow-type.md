---
title: "Choose a skeleton’s arrow type"
topic_id: addon.entityjs.choose-a-skeleton-s-arrow-type
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.choose-a-skeleton-s-arrow-type.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_choose-a-skeleton-s-arrow-type.js`. Restart Minecraft.

## Syntax

`event.create(id, type).setArrow(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:spectral_archer'` | Registry name for the new entry. |
| `type` | `'minecraft:skeleton'` | Selects the builder type. |
| `stack` | `'minecraft:spectral_arrow'` | Item stack to use. |

`setArrow(stack)` selects the ammunition returned for this skeleton variant.

## Example

```javascript
// Give one skeleton variant spectral arrows.
StartupEvents.registry('entity_type', event => {
	// Supply the new ID and vanilla skeleton builder.
	event.create('kubejs:spectral_archer', 'minecraft:skeleton')
		.setArrow('minecraft:spectral_arrow')
})
```

## What it does

The custom skeleton selected a spectral arrow for a bow. A vanilla skeleton selected a regular arrow.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
