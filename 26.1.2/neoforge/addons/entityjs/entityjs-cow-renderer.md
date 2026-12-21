---
title: Reuse the cow renderer
topic_id: addon.entityjs.entityjs-cow-renderer
kind: guide
addon_id: entityjs
folders:
  - startup_scripts
examples:
  - addon.entityjs.entityjs-cow-renderer.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Restart Minecraft with this startup script, then run `/summon kubejs:meadow_cow` with commands enabled.

## Syntax

`event.createCustom(id, entityClass, callback)` registers a type using the cow class. `.setRendererFromType(EntityType.COW)` reuses the vanilla renderer.

## Example

```javascript
// Register a separate cow type with the vanilla cow renderer.
// Target the entity_type registry and use the callback to register entries.
StartupEvents.registry('entity_type', event => {
	// Use the Minecraft cow class for the new type.
	const Cow = Java.loadClass('net.minecraft.world.entity.animal.cow.Cow')
	// Look up the built-in cow type for its renderer.
	const EntityType = Java.loadClass('net.minecraft.world.entity.EntityType')
	// Use the maximum health attribute when building the cow.
	const Attributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
	// Give the new cow 24 maximum health and skip the spawn egg.
	// ID, entity class, predicate.
	event.createCustom('kubejs:meadow_cow', Cow, cow => cow.isPersistenceRequired(true))
		// Attribute, base value.
		.attributes(attributes => attributes.add(Attributes.MAX_HEALTH, 24))
		.setRendererFromType(EntityType.COW)
		.noEggItem()
})
```

## What it does

The new cow uses Minecraft’s cow model and texture. It has 24 maximum health and no custom spawn egg. The renderer comes from `EntityType.COW`, so this example needs no custom model file.
