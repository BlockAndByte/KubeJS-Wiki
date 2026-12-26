---
title: "Set a search radius for an Eye of Ender"
topic_id: addon.entityjs.set-a-search-radius-for-an-eye-of-ender
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.set-a-search-radius-for-an-eye-of-ender.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_set-a-search-radius-for-an-eye-of-ender.js`. Restart Minecraft.

## Syntax

`item.signalToStructure(id, radius)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:fortress'` | Identifies the entry. |
| `radius` | `24` | Search radius for locating the target structure. |

`signalToStructure(id, radius)` selects a structure. `signalToStructureTag(tag, radius)` selects a group. Omitting the radius sets it to 100 chunks in this build.

## Example

```javascript
// Set a structure search target for a custom eye.
StartupEvents.registry('entity_type', event => {
	// Give the eye an ID and select the Eye of Ender builder.
	const eye = event.create('kubejs:fortress_eye', 'minecraft:eye_of_ender')
	eye.item(item => {
		// Set the structure ID and the search radius in chunks.
		item.signalToStructure('minecraft:fortress', 24)
	})
})
```

## What it does

The registered eye used the requested builder. Both the structure and tag forms registered matching items with and without a radius. The radius defaults come from the installed builder code. Search distance and flight have not been measured.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
