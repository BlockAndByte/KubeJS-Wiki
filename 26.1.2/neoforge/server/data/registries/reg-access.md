---
title: Read registry access
topic_id: core.server.reg-access
kind: guide
folders:
  - server_scripts
examples:
  - core.server.reg-access.example
section: Server scripts
related:
  - core.server.reg-values
  - core.server.reg-holders
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`access.wrapRegistry(id).contains(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:item'` | Identifier of the registry to wrap. |
| `value` | `'minecraft:stick'` | Value to check with `contains`. |

`access.wrapRegistry(id)` provides the registry wrapper for ID checks.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Get registry access.
	const access = Registry.access()
	console.info(
		'reg-access ' +
			[
				access.item().key().identifier(),
				access.block().key().identifier(),
				access.wrapRegistry('minecraft:item').contains('minecraft:stick'),
				access.registries().count()
			].join(' / ')
	)
})
```

## What it does

Reads the item and block registry IDs, checks for a stick in the wrapped item registry and counts the available registries.
