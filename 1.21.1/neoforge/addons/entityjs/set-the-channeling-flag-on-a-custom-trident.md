---
title: "Set the channeling flag on a custom trident"
topic_id: addon.entityjs.set-the-channeling-flag-on-a-custom-trident
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.set-the-channeling-flag-on-a-custom-trident.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_set-the-channeling-flag-on-a-custom-trident.js`. Restart Minecraft.

## Syntax

`event.create(id, type).noItem().setIsChanneling(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:storm'` | Registry name for the new entry. |
| `type` | `'minecraft:trident'` | Selects the builder type. |
| `callback` | `trident => { … }` | Determines whether channeling applies. |

`noItem()` skips item registration. `setIsChanneling(callback)` supplies a boolean for the projectile.

## Example

```javascript
// Give a custom trident entity the channeling flag.
StartupEvents.registry('entity_type', event => {
	// Supply the new entity ID and vanilla trident builder.
	event.create('kubejs:storm', 'minecraft:trident')
		.noItem()
		.setIsChanneling(trident => true)
})
```

## What it does

The custom trident reported channeling without a matching item. A second trident without that callback returned false. The check did not trigger a lightning strike.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
