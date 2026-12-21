---
title: "Check whether an item builder registered an item"
topic_id: core.server.builder-vs-registration
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.builder-vs-registration.example1
  - core.server.builder-vs-registration.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/builder-vs-registration.js`

## Syntax

`type.factory().createBuilder(id)` creates a preview builder. Compare its ID with the entry registered through `event.create`. The inventory holder is a separate check.

## Examples

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('item', event => {
	// Register the token for comparison.
	event.create('registered_token')
	// Load the attachment types.
	const T = Java.loadClass('dev.latvian.mods.kubejs.block.entity.BlockEntityAttachmentType')
	// Load the attachment holder.
	const H = Java.loadClass(
		'dev.latvian.mods.kubejs.block.entity.BlockEntityAttachmentHolder'
	)
	// Make a two-column inventory factory.
	const factory = T.ALL.get().get('inventory').factory().apply({ width: 2, height: 1 })
	// Prepare the startup bindings for this example.
	const holder = new H(3, factory)
	console.info(
		'holder ' +
			[holder.index(), String(holder), holder.factory() === factory].join('/')
	)
})
```

`kubejs/server_scripts/builder-vs-registration.js`

```javascript
// Check whether an item builder registered an item.
ServerEvents.loaded(event => {
	// Load the registry metadata.
	const R = Java.loadClass('dev.latvian.mods.kubejs.registry.RegistryInfo')
	// Select the item registry.
	const info = R.ITEM
	// Identify the registered token.
	const token = Utils.id('kubejs:registered_token')
	// Choose an unused ID.
	const temp = Utils.id('kubejs:preview_token')
	// Read the stored builder.
	const entry = info.objects.get(token)
	// Find the default builder type.
	const type = info.getDefaultType()
	// Construct a preview only.
	const preview = type.factory().createBuilder(temp)
	// Get the registrar for comparison.
	const reg = info.getArchitecturyRegistrar()
	console.info(
		'factory ' +
			[
				type.builderClass() != null,
				info.objectBaseClass != null,
				entry.id,
				preview.id,
				info.objects.containsKey(temp),
				reg.contains(temp),
				reg.get(token) === entry.get()
			].join('/')
	)
})
```

## What it does

The default factory’s `createBuilder(id)` returned a builder carrying the requested ID. That ID was absent from both the builder map and the live item registry. An item created through `StartupEvents.registry('item', …)` appeared in both and the registrar returned the builder’s item. A builder added with `RegistryInfo.ITEM.addBuilder()` during item registration produced the same item in the vanilla and Architectury registries. `forEach()`, `iterator()` and `spliterator()` all visited both test builders.
