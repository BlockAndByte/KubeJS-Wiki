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
  - core.server.fluid-pattern
  - core.server.fluid-registry
  - core.server.fluid-filter
  - core.server.fluid-component-match
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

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
