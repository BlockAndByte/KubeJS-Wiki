---
title: Look up a fluid type
topic_id: core.server.fluid-types
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-types.example
section: Server scripts
related:
  - core.server.fluid-registry
  - core.server.fluid-test
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Fluid.getType(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:water'` | Identifies the entry. |

`Fluid.getId(type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `Fluid.getType('minecraft:water')` | Selects the type to use. |

`Fluid.exists(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `id` | Identifies the entry. |

Look up a fluid type by ID with `Fluid.getType(id)`. `Fluid.getId(type)` returns its ID and `Fluid.exists(id)` checks registration.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Look up the ID of water.
	const id = Fluid.getId(Fluid.getType('minecraft:water'))
	console.info(
		'fluid-types ' +
			(id +
				' ' +
				Fluid.types.size() +
				' ' +
				Fluid.exists(id) +
				' ' +
				Fluid.exists('minecraft:unknown_example'))
	)
})
```

## What it does

Looks up water, reads its ID back, and counts registered fluid types. Water exists. The test ID `minecraft:unknown_example` does not. The count depends on the pack.
