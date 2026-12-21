---
title: Read an item ID
topic_id: core.server.stack-identity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-identity.example
section: Server scripts
related:
  - core.server.stack-item-reader
  - core.server.stack-first
  - core.server.round-trip-stack-codec
  - core.server.stack-ability
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Item.of('minecraft:diamond_hoe')` Create the item stack used below.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const hoe = Item.of('minecraft:diamond_hoe')
	console.info(
		'identity ' +
			hoe.id +
			' ' +
			hoe.mod +
			' ' +
			hoe.idLocation +
			' ' +
			hoe.key +
			' ' +
			hoe.registryId
	)
})
```

## What it does

Logs the identifier, namespace, item key and registry key. The hoe belongs to the `minecraft:item` registry.
