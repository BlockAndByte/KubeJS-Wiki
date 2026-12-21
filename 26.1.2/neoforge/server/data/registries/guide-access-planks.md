---
title: Compare tag loading with tag membership
topic_id: core.server.guide-access-planks
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-access-planks.example
section: Server scripts
related:
  - core.server.guide-access-items
  - core.server.guide-access-registry
  - core.server.guide-access-list
  - core.server.guide-access-blocks
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`access.isTagLoaded(key)` checks loading state. Use `hasTag(id)` on a stack to test actual membership.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the RegistryAccessContainer Java class.
	const Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
	// Get registry access.
	const access = Access.of()
	// Load the ItemTags Java class.
	const Tags = Java.loadClass('net.minecraft.tags.ItemTags')
	console.info(
		'Compare tag loading with tag membership (planks) = ' + access.isTagLoaded(Tags.PLANKS)
	)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the RegistryAccessContainer Java class.
	const Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
	// Get registry access.
	const access = Access.of()
	// Load the ItemTags Java class.
	const Tags = Java.loadClass('net.minecraft.tags.ItemTags')
	console.info(
		'Compare tag loading with tag membership (context tag) = ' +
			access.context().isTagLoaded(Tags.PLANKS)
	)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'Compare tag loading with tag membership (oak control) = ' +
			Item.of('minecraft:oak_planks').hasTag('minecraft:planks')
	)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'Compare tag loading with tag membership (stone control) = ' +
			Item.of('minecraft:stone').hasTag('minecraft:planks')
	)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the RegistryAccessContainer Java class.
	const Access = Java.loadClass('dev.latvian.mods.kubejs.util.RegistryAccessContainer')
	// Get registry access.
	const access = Access.of()
	// Load the BlockTags Java class.
	const Tags = Java.loadClass('net.minecraft.tags.BlockTags')
	console.info(
		'Compare tag loading with tag membership (block control) = ' +
			access.isTagLoaded(Tags.PLANKS)
	)
})
```

## What it does

Both item tag loading checks and the block tag loading check returned `false` in this callback. Oak planks still matched the item tag and stone did not. To decide if a stack belongs to a tag, use its membership check.
