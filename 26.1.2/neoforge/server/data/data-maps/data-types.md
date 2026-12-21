---
title: Look up a data map by ID
topic_id: core.server.data-types
kind: guide
folders:
  - server_scripts
examples:
  - core.server.data-types.example
section: Server scripts
related:
  - core.server.data-item
  - core.server.data-map
  - core.server.data-compost
  - core.server.set-a-biome-villager-type
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`DataMap.of(registry, key)` retrieves the map. `DataMap.typeOf(registry, key)` retrieves its type. Both calls use the registry first.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Open the item registry.
	const items = Registry.of('minecraft:item')
	// Store the key identifier for use below.
	const key = 'neoforge:compostables'
	console.info(
		'data-types ' +
			[
				DataMap[
					// Registry, entry ID.
					'of(dev.latvian.mods.kubejs.plugin.builtin.wrapper.RegistryWrapper,net.minecraft.resources.Identifier)'
				](items, key)
					.type()
					.id(),
				// Registry ID, data map ID.
				DataMap.of('minecraft:item', key).type().id(),
				DataMap[
					// Registry, entry ID.
					'typeOf(dev.latvian.mods.kubejs.plugin.builtin.wrapper.RegistryWrapper,net.minecraft.resources.Identifier)'
				](items, key).id(),
				// Registry, ID.
				DataMap.typeOf('minecraft:item', key).id()
			].join(' / ')
	)
})
```

## What it does

Retrieves a map and its type using the item registry wrapper and again using the item registry ID. Each lookup identified `neoforge:compostables`.

## Issues

> `DataMap.of(items, key)` was ambiguous with a registry wrapper. The signature in brackets selects the intended overload. The ID-only call is shorter.
