---
layout: wiki
title: "Look up a data map by ID"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in items.
	const items = Registry.of('minecraft:item')
	// Store the key identifier for use below.
	const key = 'neoforge:compostables'
	console.info(
		'data-types ' +
			[
				DataMap[
					'of(dev.latvian.mods.kubejs.plugin.builtin.wrapper.RegistryWrapper,net.minecraft.resources.Identifier)'
				](items, key)
					.type()
					.id(),
				DataMap.of('minecraft:item', key).type().id(),
				DataMap[
					'typeOf(dev.latvian.mods.kubejs.plugin.builtin.wrapper.RegistryWrapper,net.minecraft.resources.Identifier)'
				](items, key).id(),
				DataMap.typeOf('minecraft:item', key).id()
			].join(' / ')
	)
})
```

## What it does

Retrieves a map and its type using the item registry wrapper and again using the item registry ID. Each lookup identified `neoforge:compostables`.

## Issues

> `DataMap.of(items, key)` was ambiguous with a registry wrapper. The signature in brackets selects the intended overload. The ID-only call is shorter.
