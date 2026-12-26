---
title: "Choose a filled bucket for a water creature"
topic_id: addon.entityjs.choose-a-filled-bucket-for-a-water-creature
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.choose-a-filled-bucket-for-a-water-creature.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_choose-a-filled-bucket-for-a-water-creature.js`. Restart Minecraft.

## Syntax

`event.create(id, type).setCanBeBucketed(enabled).bucketItemStack(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:bucket_fish'` | Registry name for the new entry. |
| `type` | `'entityjs:watercreature'` | Selects the builder type. |
| `enabled` | `true` | Controls whether a bucket can collect the entity. |
| `callback` | `entity => { … }` | Returns the bucket stack representing the captured entity. |

`setCanBeBucketed(true)` enables the bucket option. `bucketItemStack(callback)` supplies a filled item stack.

## Example

```javascript
// Select a filled bucket for a water creature.
StartupEvents.registry('entity_type', event => {
	// Supply a new ID and the water creature builder.
	event.create('kubejs:bucket_fish', 'entityjs:watercreature')
		.setCanBeBucketed(true)
		.bucketItemStack(entity => Item.of('minecraft:cod_bucket'))
})
```

## What it does

The creature returned a vanilla cod bucket. This does not make the vanilla bucket release a custom creature.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
